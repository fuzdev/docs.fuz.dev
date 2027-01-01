import { describe, test, assert } from 'vitest';

import { coherence_entries, coherence_probes } from '#routes/coherence/coherence.ts';
import { evidence_target_parse, mdz_references, type EvidenceEntry } from '#routes/evidence.ts';
import { glossary_entries } from '#routes/glossary/glossary.ts';
import type { PlacedProbeEntry } from '#routes/probe.ts';
import {
	cited_place_url,
	project_reads,
	reads_place_count,
	repo_reads,
	site_reads
} from '#routes/projects/site_reads.ts';
import { STACK_OWNER, stack_projects, stack_repos } from '#routes/stack_projects.ts';
import { values_entries, values_probes } from '#routes/values/values.ts';
import { verify_entries, verify_probes } from '#routes/verify/verify.ts';

const entry = (label: string, content: string, anchor?: string): EvidenceEntry => ({
	record: label,
	content,
	label,
	path: '/verify',
	...(anchor === undefined ? {} : { anchor })
});

describe('repo_reads', () => {
	const reads = repo_reads(
		[
			entry(
				'one',
				`the [audits](https://github.com/${STACK_OWNER}/alpha/blob/main/docs/a.md#rules)`
			),
			entry(
				'two',
				`the [audits](https://github.com/${STACK_OWNER}/alpha/blob/main/docs/a.md#rules)`,
				'x'
			),
			entry('three', `the [file](https://github.com/${STACK_OWNER}/alpha/blob/main/docs/a.md)`),
			entry('four', `the [repo](https://github.com/${STACK_OWNER}/beta)`),
			entry('five', 'a [page](/skills/fuz-stack) and [another site](https://example.com/x)'),
			entry('six', 'a [repo of someone else](https://github.com/other/alpha/blob/main/a.md)')
		],
		[
			{
				record: 'p1',
				label: 'one',
				path: '/verify',
				probe: { kind: 'check_script', repo: 'alpha', has: 'npm test' }
			},
			{
				record: 'p2',
				label: 'two',
				path: '/verify',
				anchor: 'x',
				probe: { kind: 'check_script', repo: 'alpha', has: 'npm test' }
			},
			{
				record: 'p3',
				label: 'one',
				path: '/verify',
				probe: { kind: 'file', repo: 'gamma', path: 'a' }
			}
		] satisfies Array<PlacedProbeEntry>
	);

	test('a place is a file or one heading of it, the file as a whole first, with each record once', () => {
		const alpha = reads.get('alpha')!;
		assert.deepEqual(
			alpha.files.map((file) => file.path),
			['docs/a.md']
		);
		assert.deepEqual(
			alpha.files[0]!.places.map((place) => place.fragment),
			[null, 'rules']
		);
		assert.deepEqual(
			alpha.files[0]!.places[1]!.records.map((record) => record.label),
			['one', 'two']
		);
		assert.strictEqual(reads_place_count(alpha), 2);
	});

	test('a link to a repo itself is one to its README', () => {
		assert.deepEqual(
			reads.get('beta')!.files.map((file) => file.path),
			['README.md']
		);
	});

	test('a link to this site, to another site, or to another owner is no repo of the stack', () => {
		assert.deepEqual([...reads.keys()].sort(), ['alpha', 'beta', 'gamma']);
	});

	test('a probe that two records carry is one probe with both records', () => {
		const alpha = reads.get('alpha')!;
		assert.strictEqual(alpha.probes.length, 1);
		assert.deepEqual(
			alpha.probes[0]!.records.map((record) => record.label),
			['one', 'two']
		);
		assert.strictEqual(reads.get('gamma')!.files.length, 0);
	});

	test('a place links its file at the main branch, at the heading when there is one', () => {
		assert.strictEqual(
			cited_place_url('alpha', 'docs/a.md', 'rules'),
			`https://github.com/${STACK_OWNER}/alpha/blob/main/docs/a.md#rules`
		);
		assert.strictEqual(
			cited_place_url('alpha', 'docs/a.md', null),
			`https://github.com/${STACK_OWNER}/alpha/blob/main/docs/a.md`
		);
	});
});

describe('site_reads', () => {
	const entries = [
		...coherence_entries(),
		...values_entries(),
		...verify_entries(),
		...glossary_entries()
	];
	const probes = [...coherence_probes(), ...values_probes(), ...verify_probes()];
	const reads = site_reads();

	// counted a second way, from the links, so a link the grouping drops fails here
	test('every link of the data to a file of a stack repo is a record of its place', () => {
		let linked = 0;
		for (const { content, label, path, anchor } of entries) {
			for (const reference of mdz_references(content)) {
				const target = evidence_target_parse(reference);
				if (target.kind !== 'repo_file' || target.owner !== STACK_OWNER) continue;
				linked++;
				const place = reads
					.get(target.repo)
					?.files.find((file) => file.path === target.path)
					?.places.find((p) => p.fragment === target.fragment);
				assert.ok(place, reference);
				assert.ok(
					place.records.some(
						(record) => record.label === label && record.path === path && record.anchor === anchor
					),
					`${label}: ${reference}`
				);
			}
		}
		assert.ok(linked > 0);
	});

	test('every probe of the data is under its repo, with its record', () => {
		assert.ok(probes.length > 0);
		for (const { probe, label } of probes) {
			const probed = reads
				.get(probe.repo)
				?.probes.find((p) => JSON.stringify(p.probe) === JSON.stringify(probe));
			assert.ok(probed, `${probe.repo}: ${label}`);
			assert.ok(
				probed.records.some((record) => record.label === label),
				label
			);
		}
	});

	test('every repo read is a repo of a stack project, and each is listed under its project once', () => {
		for (const repo of reads.keys()) assert.ok(stack_repos.has(repo), repo);
		const listed = stack_projects.flatMap((p) => project_reads(p, reads)).map((r) => r.repo);
		assert.deepEqual(listed.toSorted(), [...reads.keys()].toSorted());
		for (const project of stack_projects) {
			for (const r of project_reads(project, reads)) assert.include(project.repos, r.repo);
		}
	});
});
