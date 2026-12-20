import { describe, test, assert } from 'vitest';

import { claim_hold_of, claim_holds, claim_sections } from '#routes/about/claims/claims_summary.ts';
import { failures, failure_holds } from '#routes/coherence/coherence.ts';
import { glossary_terms } from '#routes/glossary/glossary.ts';
import { site_sections } from '#routes/site_sections.ts';
import { values } from '#routes/values/values.ts';
import { checks } from '#routes/verify/verify.ts';

describe('claim_hold_of', () => {
	test('a probe anywhere in a record counts first', () => {
		assert.strictEqual(
			claim_hold_of({
				text: 'a [link](https://example.com)',
				runs: [{ probes: [{ kind: 'check_script', repo: 'tsv', has: 'x' }] }]
			}),
			'probe'
		);
	});

	test('a link in any string counts next, and an empty list of probes is none', () => {
		assert.strictEqual(claim_hold_of({ does: 'x', evidence: ['a [link](/skills)'] }), 'link');
		assert.strictEqual(claim_hold_of({ text: 'a [link](/skills)', probes: [] }), 'link');
	});

	test('a record with neither is held by nothing', () => {
		assert.strictEqual(claim_hold_of('a sentence'), 'none');
		assert.strictEqual(claim_hold_of({ label: 'x', why: 'y' }), 'none');
	});
});

describe('claim_sections', () => {
	test('each is a section of the site, in the site order', () => {
		const names = claim_sections.map((section) => section.name);
		const order = site_sections.map((section) => section.name as string);
		assert.deepEqual(
			names,
			order.filter((name) => names.includes(name))
		);
		assert.strictEqual(new Set(names).size, names.length);
	});

	test("a kind's counts add up to its total, and a section's to its kinds'", () => {
		for (const section of claim_sections) {
			assert.ok(section.kinds.length > 0, section.name);
			let total = 0;
			for (const kind of section.kinds) {
				assert.ok(kind.total > 0, `${section.name}: ${kind.label}`);
				assert.strictEqual(
					claim_holds.reduce((sum, hold) => sum + kind.counts[hold], 0),
					kind.total,
					`${section.name}: ${kind.label}`
				);
				total += kind.total;
			}
			assert.strictEqual(section.total, total, section.name);
			assert.strictEqual(
				claim_holds.reduce((sum, hold) => sum + section.counts[hold], 0),
				total,
				section.name
			);
			const labels = section.kinds.map((kind) => kind.label);
			assert.strictEqual(new Set(labels).size, labels.length, section.name);
		}
	});

	const section_of = (name: string) => claim_sections.find((section) => section.name === name)!;
	const kind_total = (name: string, label: string): number =>
		section_of(name).kinds.find((kind) => kind.label === label)?.total ?? 0;

	// counted a second way, from the data, so a kind that drops records fails here
	test('the records counted are the ones the data pages show', () => {
		const holds = failures.flatMap((failure) => failure_holds(failure));
		assert.strictEqual(
			kind_total('coherence', 'Holds') + kind_total('coherence', 'Rungs out of reach'),
			holds.length
		);
		assert.strictEqual(
			kind_total('values', 'Where the stack falls short'),
			values.reduce((sum, value) => sum + value.shortfalls.length, 0)
		);
		assert.strictEqual(
			kind_total('verify', 'Where a check is built') +
				kind_total('verify', 'What a check leaves out'),
			checks.reduce((sum, check) => sum + check.built.length + check.limits.length, 0)
		);
		assert.strictEqual(section_of('glossary').total, glossary_terms.length);
	});

	test('review is counted in the units the page keeps its flags in', () => {
		const coherence = section_of('coherence').reviewed;
		assert.strictEqual(coherence.of, failures.length);
		assert.strictEqual(coherence.done, failures.filter((failure) => failure.reviewed).length);
		for (const section of claim_sections) {
			assert.ok(section.reviewed.done <= section.reviewed.of, section.name);
			assert.match(section.claims_checked, /^\d{4}-\d{2}-\d{2}$/, section.name);
		}
	});
});
