import { describe, test, assert } from 'vitest';

import * as coherence_data from '#routes/coherence/coherence.ts';
import * as values_data from '#routes/values/values.ts';
import * as verify_data from '#routes/verify/verify.ts';
import { failure_holds, failures, hold_id } from '#routes/coherence/coherence.ts';
import {
	lens_record_keys,
	lens_record_kinds,
	project_lens,
	project_lens_sections,
	project_lens_size,
	type LensRecordKey,
	type ProjectLens
} from '#routes/projects/project_lens.ts';
import {
	record_mentions_project,
	record_projects,
	record_strings,
	text_mentions_project
} from '#routes/projects/project_mention.ts';
import { stack_projects, type StackProject } from '#routes/stack_projects.ts';
import { efficiency, method } from '#routes/values/values.ts';

const project = (name: string): StackProject => {
	const found = stack_projects.find((p) => p.name === name);
	assert.ok(found, `${name} is not a stack project`);
	return found;
};

describe('stack_projects', () => {
	test('each name and each repo appears once, and a name is usable in a path', () => {
		const names = stack_projects.map((p) => p.name);
		assert.strictEqual(new Set(names).size, names.length);
		const repos = stack_projects.flatMap((p) => p.repos);
		assert.strictEqual(new Set(repos).size, repos.length);
		for (const p of stack_projects) {
			assert.match(p.name, /^[a-z0-9_-]+$/);
			assert.ok(p.repos.length > 0, p.name);
		}
	});
});

describe('text_mentions_project', () => {
	const fuz = project('fuz');
	const tsv = project('tsv');
	const gro = project('gro');
	const fuz_stack = project('fuz-stack');

	test('finds a name as a whole word, with or without a possessive', () => {
		assert.ok(text_mentions_project('The install script of fuz and others', fuz));
		assert.ok(text_mentions_project("fuz's package installer", fuz));
		assert.ok(text_mentions_project('In tsv, agents', tsv));
		assert.ok(text_mentions_project('pglet and gro', gro));
	});

	test('finds a name as a package under the stack scope', () => {
		assert.ok(text_mentions_project('imports @fuzdev/gro in a task', gro));
		assert.ok(!text_mentions_project('imports @someone/gro in a task', gro));
	});

	test('does not find a name inside a longer name, a host, a file name or a capitalised word', () => {
		for (const text of [
			'fuz_schema tests its README',
			'the fuz-stack skill',
			'https://www.fuz.dev/stack',
			'an owner of fuzdev',
			'the Fuz stack page'
		]) {
			assert.ok(!text_mentions_project(text, fuz), text);
		}
		assert.ok(!text_mentions_project('tsv-format has no CI', tsv));
		assert.ok(!text_mentions_project('the page at https://tsv.fuz.dev/docs', tsv));
		assert.ok(!text_mentions_project('its gro.config.ts', gro));
		assert.ok(!text_mentions_project('Gro runs it', gro));
	});

	test('reads a link by its url alone, where a repo counts and a name does not', () => {
		assert.ok(text_mentions_project('[x](https://github.com/fuzdev/fuz/blob/main/a.md)', fuz));
		assert.ok(
			text_mentions_project('[x](https://github.com/fuzdev/tsv.fuz.dev/blob/main/a.md)', tsv)
		);
		assert.ok(text_mentions_project('[x](https://github.com/fuzdev/tsv)', tsv));
		assert.ok(
			text_mentions_project(
				'[x](https://github.com/fuzdev/vscode-extension-tsv-format)',
				project('tsv-format')
			)
		);
		for (const text of [
			'[x](https://github.com/fuzdev/tsv.fuz.dev/blob/main/a.md)',
			'[x](https://github.com/fuzdev/fuz_app/blob/main/README.md)',
			'[x](https://github.com/someone/fuz/blob/main/README.md)',
			'[x](https://github.com/fuzdev/mdz/blob/main/CLAUDE.md#fuz)'
		]) {
			assert.ok(!text_mentions_project(text, fuz), text);
		}
	});

	test('counts a route of this site for the project the route renders, and for no other', () => {
		assert.ok(text_mentions_project('The Rust [lint rules](/skills/fuz-stack#lints)', fuz_stack));
		assert.ok(text_mentions_project('The [skills](/skills)', fuz_stack));
		assert.ok(!text_mentions_project('See [values](/values)', fuz_stack));
		assert.ok(!text_mentions_project('The Rust [lint rules](/skills/fuz-stack#lints)', fuz));
	});
});

interface DataModule {
	exports: Record<string, unknown>;
	/** What the lens reads of each export it reads: the export itself, or a part of it. */
	lens: Record<string, unknown>;
	/** The exports the lens does not read, which are held to naming no project. */
	outside: Array<string>;
}

// every export of the data files the lens reads that is not a function is named here once,
// as read by the lens or as outside it, so a new one fails until it is placed
const data_modules: Record<string, DataModule> = {
	coherence: {
		exports: coherence_data,
		lens: {
			intro: coherence_data.intro,
			failures: coherence_data.failures,
			oracle_comparisons: coherence_data.oracle_comparisons,
			gates: coherence_data.gates,
			gate_gaps: coherence_data.gate_gaps,
			kept_actions: coherence_data.kept_actions,
			moved_rules: coherence_data.moved_rules
		},
		outside: [
			'claims_checked',
			'written_by',
			'passages',
			'families',
			'family_ids',
			'rungs',
			'rung_ids',
			'hold_statuses',
			'hold_status_ids',
			'wanted_legend',
			'run_whens',
			'run_when_ids',
			'oracle_kinds',
			'oracle_kind_ids',
			'oracle_disciplines',
			'oracle_discipline_ids',
			'mechanisms',
			'mechanism_ids'
		]
	},
	values: {
		exports: values_data,
		lens: {
			values: values_data.values.map((value) => [value.passes, value.shortfalls]),
			stated_orders: values_data.stated_orders,
			contexts: values_data.contexts,
			decisions: values_data.decisions,
			method: values_data.method.evidence,
			efficiency: values_data.efficiency.evidence
		},
		outside: [
			'claims_checked',
			'reviewed',
			'written_by',
			'value_kinds',
			'value_kind_ids',
			'terms',
			'term_ids',
			'headword',
			'passages'
		]
	},
	verify: {
		exports: verify_data,
		lens: {
			checks: verify_data.checks.map((check) => [check.built, check.limits])
		},
		outside: ['claims_checked', 'reviewed', 'written_by', 'intro', 'verify_sections']
	}
};

// every string the lens reads
const data_strings = record_strings(
	Object.values(data_modules).flatMap(({ lens }) => Object.values(lens))
);

// every other string of the data: the exports outside the lens, and of an export the lens
// reads in part, the rest of it
const outside_strings = ((): Array<string> => {
	const read = new Set(data_strings);
	return record_strings(Object.values(data_modules).map(({ exports }) => exports)).filter(
		(text) => !read.has(text)
	);
})();

const project_lenses = stack_projects.map(project_lens);

// what of each item a lens holds is the record itself, apart from the record it is shown with
const lens_record_of: { [K in LensRecordKey]: (item: ProjectLens[K][number]) => unknown } = {
	intro: (paragraph) => paragraph,
	failures: (failure) => [failure.name, failure.summary],
	holds: ({ hold }) => hold,
	comparisons: (comparison) => comparison,
	gates: (gate) => gate,
	gate_gaps: (gap) => gap,
	kept_actions: (kept) => kept,
	moved_rules: (moved) => moved,
	stated_orders: (order) => order,
	decisions: (decision) => decision,
	passes: ({ pass }) => pass,
	shortfalls: ({ shortfall }) => shortfall,
	contexts: (context) => context,
	passage_evidence: ({ evidence }) => evidence,
	verifications: ({ entry }) => entry
};

const lens_strings = (lens: ProjectLens): Set<string> =>
	new Set(
		record_strings(
			lens_record_keys.map((key) =>
				(lens[key] as Array<unknown>).map(lens_record_of[key] as (item: unknown) => unknown)
			)
		)
	);

describe('data modules', () => {
	test('every export that is not a function is read by the lens or named as outside it', () => {
		for (const [module, { exports, lens, outside }] of Object.entries(data_modules)) {
			const placed = [...Object.keys(lens), ...outside];
			assert.strictEqual(new Set(placed).size, placed.length, `${module} places an export twice`);
			assert.deepEqual(
				Object.keys(exports)
					.filter((name) => typeof exports[name] !== 'function')
					.sort(),
				placed.sort(),
				module
			);
		}
	});
});

describe('project_lenses', () => {
	// the claim the pages make: a record that names a project is in that project's lens
	test('every string in the data that names a project is in its lens', () => {
		assert.ok(data_strings.length > 0);
		let found = 0;
		for (const lens of project_lenses) {
			const strings = lens_strings(lens);
			for (const text of data_strings) {
				if (!text_mentions_project(text, lens.project)) continue;
				found++;
				assert.ok(strings.has(text), `${lens.project.name} is missing "${text}"`);
			}
		}
		assert.ok(found > 0, 'no string named any project, so nothing was checked');
	});

	// a probe's strings are commands, where `gro check` names no project
	test('a probe counts by the repo it is of, and never by a word in its command', () => {
		const project = (name: string): StackProject => stack_projects.find((p) => p.name === name)!;
		const record = {
			text: 'nothing named here',
			runs: [{ probes: [{ kind: 'check_script', repo: 'mdz', has: 'gro check' }] }]
		};
		assert.deepEqual(record_strings(record), ['nothing named here']);
		assert.ok(record_mentions_project(record, project('mdz')));
		assert.ok(!record_mentions_project(record, project('gro')));
		// a repo that is a project's second one, or is named apart from its project
		const site = { probes: [{ kind: 'file', repo: 'docs.fuz.dev', path: 'x' }] };
		assert.ok(record_mentions_project(site, project('fuz-stack')));
	});

	// a page links a record to these, so they must be the projects whose pages list it
	test('record_projects are the projects a record mentions, in the stack order', () => {
		const record = {
			text: 'zap and gro',
			probes: [{ kind: 'file', repo: 'mdz', path: 'x' }]
		};
		const found = record_projects(record);
		assert.deepEqual(
			found.map((p) => p.name),
			['mdz', 'gro', 'zap']
		);
		for (const p of stack_projects) {
			assert.strictEqual(found.includes(p), record_mentions_project(record, p), p.name);
		}
		assert.deepEqual(record_projects('nothing named here'), []);
	});

	// what the lens does not read must name no project, or a lens would miss it
	test('the data outside the lens names no project', () => {
		assert.ok(outside_strings.length > 0);
		for (const text of outside_strings) {
			for (const p of stack_projects) {
				assert.ok(!text_mentions_project(text, p), `"${text}" names ${p.name}`);
			}
		}
	});

	test('a lens holds an array for every kind of record, and its size is the sum of them', () => {
		for (const lens of project_lenses) {
			const { project: _, ...records } = lens;
			assert.deepEqual(Object.keys(records).sort(), lens_record_keys.toSorted());
			let size = 0;
			for (const record of Object.values(records)) {
				assert.ok(Array.isArray(record), lens.project.name);
				size += record.length;
			}
			assert.strictEqual(project_lens_size(lens), size, lens.project.name);
		}
	});

	// kinds that share a noun are counted together, so they must be listed together
	test('kinds of record that share a noun share a section', () => {
		const sections: Map<string, string> = new Map();
		for (const key of lens_record_keys) {
			const { section, one, many } = lens_record_kinds[key];
			assert.strictEqual(sections.get(one) ?? section, section, key);
			sections.set(one, section);
			assert.notStrictEqual(one, many, key);
		}
	});

	test('a lens has sections exactly when it has records', () => {
		for (const lens of project_lenses) {
			const sections = Object.keys(project_lens_sections(lens));
			assert.strictEqual(sections.length > 0, project_lens_size(lens) > 0, lens.project.name);
		}
	});

	test("a hold's anchor is distinct within a lens", () => {
		for (const lens of project_lenses) {
			const ids = lens.holds.map(({ failure, rung }) => hold_id(failure, rung));
			assert.strictEqual(new Set(ids).size, ids.length, lens.project.name);
		}
	});

	test("a passage's evidence is labelled with the passage that cites it", () => {
		let seen = 0;
		for (const lens of project_lenses) {
			for (const { passage, evidence } of lens.passage_evidence) {
				seen++;
				const cited = passage === 'method' ? method.evidence : efficiency.evidence;
				assert.include(cited, evidence, lens.project.name);
			}
		}
		assert.ok(seen > 0, 'no passage evidence named any project, so nothing was checked');
	});

	// a control on the matcher itself, with data whose answer is known
	test('tsv is named by its own comparison and by some holds, and not by every hold', () => {
		const tsv = project_lens(project('tsv'));
		assert.ok(tsv.comparisons.some((c) => c.project === 'tsv formatter'));
		assert.ok(tsv.holds.length > 0);
		const unreached = failures.flatMap((f) => failure_holds(f)).length;
		assert.ok(tsv.holds.length < unreached, 'every hold names tsv, so the matcher matches all');
	});
});
