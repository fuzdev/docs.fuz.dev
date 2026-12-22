import { describe, test, assert } from 'vitest';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import * as coherence_data from '#routes/coherence/coherence.ts';
import {
	probe_check_file,
	probe_check_snapshot,
	probe_label,
	probes_check_files,
	probes_check_snapshot,
	type Probe
} from '#routes/probe.ts';
import { stack_snapshot } from '#routes/projects/stack_data.ts';
import type { StackRepo, StackSnapshot } from '#routes/projects/stack_snapshot.ts';
import { stack_repos } from '#routes/stack_projects.ts';
import * as values_data from '#routes/values/values.ts';
import * as verify_data from '#routes/verify/verify.ts';

const repo = (name: string, rest: Partial<StackRepo> = {}): StackRepo => ({
	repo: name,
	project: name,
	commit: '0'.repeat(40),
	npm: true,
	cargo: false,
	exports: false,
	check_script: null,
	check_lines: null,
	docs: [],
	third_party: [],
	workflows: [],
	...rest
});

const snapshot: StackSnapshot = {
	checked: '2026-01-01',
	edges: [],
	repos: [
		repo('alpha', {
			check_script: 'gro check && npm run audit',
			workflows: [
				{
					file: 'check.yml',
					on: [{ event: 'push' }],
					jobs: [
						{
							id: 'build',
							runs_on: 'x',
							steps: [{ uses: 'npm/run-audit', pin: 'commit' }, { run: 'npm ci\nnpm run check' }]
						}
					]
				},
				{
					file: 'release.yml',
					on: [{ event: 'push' }],
					jobs: [{ id: 'publish', runs_on: 'x', steps: [{ run: 'npm publish' }] }]
				}
			]
		}),
		repo('beta')
	]
};

describe('probe_check_snapshot', () => {
	test('a check script has or lacks a string', () => {
		assert.isNull(
			probe_check_snapshot({ kind: 'check_script', repo: 'alpha', has: 'gro check' }, snapshot)
		);
		assert.isNull(
			probe_check_snapshot({ kind: 'check_script', repo: 'alpha', lacks: 'deploy' }, snapshot)
		);
		assert.isString(
			probe_check_snapshot({ kind: 'check_script', repo: 'alpha', has: 'deploy' }, snapshot)
		);
		assert.isString(
			probe_check_snapshot(
				{ kind: 'check_script', repo: 'alpha', lacks: 'npm run audit' },
				snapshot
			)
		);
	});

	test("a workflow's commands are searched, in every file or in the one named, and never its actions", () => {
		assert.isNull(
			probe_check_snapshot({ kind: 'workflow', repo: 'alpha', has: 'npm publish' }, snapshot)
		);
		assert.isString(
			probe_check_snapshot(
				{ kind: 'workflow', repo: 'alpha', file: 'check.yml', has: 'npm publish' },
				snapshot
			)
		);
		assert.isNull(
			probe_check_snapshot(
				{ kind: 'workflow', repo: 'alpha', file: 'check.yml', lacks: 'npm publish' },
				snapshot
			)
		);
		assert.isString(
			probe_check_snapshot({ kind: 'workflow', repo: 'alpha', has: 'run-audit' }, snapshot)
		);
	});

	test('a step that may fail without failing its job holds nothing', () => {
		const loose: StackSnapshot = {
			...snapshot,
			repos: [
				repo('alpha', {
					workflows: [
						{
							file: 'check.yml',
							on: [{ event: 'push' }],
							jobs: [
								{
									id: 'build',
									runs_on: 'x',
									steps: [{ run: 'npm ci' }, { run: 'npm run audit', continue_on_error: 'true' }]
								}
							]
						}
					]
				})
			]
		};
		assert.isString(
			probe_check_snapshot({ kind: 'workflow', repo: 'alpha', has: 'npm run audit' }, loose)
		);
	});

	test('a probe of something the repo does not have fails, a `lacks` included', () => {
		assert.isString(
			probe_check_snapshot({ kind: 'check_script', repo: 'beta', lacks: 'x' }, snapshot)
		);
		assert.isString(probe_check_snapshot({ kind: 'workflow', repo: 'beta', lacks: 'x' }, snapshot));
		assert.isString(
			probe_check_snapshot(
				{ kind: 'workflow', repo: 'alpha', file: 'none.yml', lacks: 'x' },
				snapshot
			)
		);
		assert.isString(
			probe_check_snapshot({ kind: 'check_script', repo: 'gamma', has: 'x' }, snapshot)
		);
	});
});

describe('probe_check_file', () => {
	const repos_dir = {
		read_text_if_exists: (path: string) =>
			Promise.resolve(path === 'alpha/package.json' ? '{"scripts":{"mutate":"x"}}' : null)
	};

	test('a file exists, and has a string when one is asked for', async () => {
		assert.isNull(
			await probe_check_file({ kind: 'file', repo: 'alpha', path: 'package.json' }, repos_dir)
		);
		assert.isNull(
			await probe_check_file(
				{ kind: 'file', repo: 'alpha', path: 'package.json', has: '"mutate"' },
				repos_dir
			)
		);
		assert.isString(
			await probe_check_file(
				{ kind: 'file', repo: 'alpha', path: 'package.json', has: 'nope' },
				repos_dir
			)
		);
		assert.isString(
			await probe_check_file({ kind: 'file', repo: 'alpha', path: 'gone.ts' }, repos_dir)
		);
	});
});

// the checks a run makes over a list of probes: the tests' over the snapshot, the
// evidence task's over the checkouts
describe('probes_check_snapshot and probes_check_files', () => {
	const held: Probe = { kind: 'check_script', repo: 'alpha', has: 'gro check' };
	const file_held: Probe = { kind: 'file', repo: 'alpha', path: 'package.json' };
	const repos_dir = {
		read_text_if_exists: (path: string) =>
			Promise.resolve(path === 'alpha/package.json' ? '{}' : null)
	};

	test('a probe that holds is no failure, and each checks only its own kind', async () => {
		const entries = [
			{ record: 'a', probe: held },
			{ record: 'b', probe: file_held }
		];
		assert.deepEqual(probes_check_snapshot(entries, snapshot), []);
		assert.deepEqual(await probes_check_files(entries, repos_dir), { checked: 1, failed: [] });
	});

	// a control case: a check that cannot report a planted failure holds nothing
	test('a probe that does not hold is a failure that names its record', async () => {
		const entries = [
			{ record: 'a', probe: held },
			{ record: 'planted', probe: { kind: 'workflow', repo: 'alpha', has: 'no step runs this' } },
			{ record: 'b', probe: file_held },
			{ record: 'planted file', probe: { kind: 'file', repo: 'alpha', path: 'gone.ts' } }
		] satisfies Array<{ record: string; probe: Probe }>;
		const failed = probes_check_snapshot(entries, snapshot);
		assert.strictEqual(failed.length, 1);
		assert.match(failed[0]!, /no step runs this.*\(planted\)$/);
		const files = await probes_check_files(entries, repos_dir);
		assert.strictEqual(files.checked, 2);
		assert.strictEqual(files.failed.length, 1);
		assert.match(files.failed[0]!, /gone\.ts.*\(planted file\)$/);
	});
});

// every probe under a `probes` key of a data module's exports, however deep
const probes_in = (record: unknown, found: Array<Probe> = []): Array<Probe> => {
	if (Array.isArray(record)) {
		for (const item of record) probes_in(item, found);
	} else if (typeof record === 'object' && record !== null) {
		for (const [key, value] of Object.entries(record)) {
			if (key === 'probes' && Array.isArray(value)) found.push(...(value as Array<Probe>));
			else probes_in(value, found);
		}
	}
	return found;
};

// the siblings are not in CI, so this holds the probes to the committed snapshot, and
// the snapshot task's `--check` holds that to the repos
describe("the probes of the pages' data", () => {
	const modules = {
		coherence: { exports: coherence_data, probes: coherence_data.coherence_probes() },
		values: { exports: values_data, probes: values_data.values_probes() },
		verify: { exports: verify_data, probes: verify_data.verify_probes() }
	};
	const entries = Object.values(modules).flatMap((m) => m.probes);

	// a probe written on a record and left out of its module's list is checked by nothing
	test('every probe in a data file is in the list its module gives the checkers', () => {
		for (const [name, { exports, probes }] of Object.entries(modules)) {
			const written = probes_in(Object.values(exports));
			assert.ok(written.length > 0, `${name} has no probes`);
			const listed = new Set(probes.map((entry) => entry.probe));
			for (const probe of written) assert.ok(listed.has(probe), `${name}: ${probe_label(probe)}`);
			assert.strictEqual(probes.length, written.length, name);
		}
	});

	test('every probe names a stack repo and a string worth searching for', () => {
		for (const { record, probe } of entries) {
			assert.ok(stack_repos.has(probe.repo), `${record}: ${probe.repo}`);
			const text = probe.kind === 'file' ? (probe.has ?? probe.path) : (probe.has ?? probe.lacks);
			assert.ok(text.trim().length >= 3, `${record}: ${probe_label(probe)}`);
			// a probe holds a relationship, so it has no version in it to go stale
			assert.notMatch(text, /\d+\.\d+\.\d+/, `${record}: ${probe_label(probe)}`);
		}
	});

	test('every probe of a check script or a workflow holds against the snapshot', () => {
		assert.deepEqual(probes_check_snapshot(entries, stack_snapshot), []);
	});

	// the evidence task runs where the siblings are and never in the gate, so the lists
	// it checks the file probes of are held by its text
	test('the evidence task checks the file probes of each of these data files', async () => {
		const source = await readFile(join(process.cwd(), 'src/routes/evidence_check.task.ts'), 'utf8');
		assert.include(source, 'probes_check_files(');
		for (const name of Object.keys(modules)) assert.include(source, `...${name}_probes()`);
	});
});
