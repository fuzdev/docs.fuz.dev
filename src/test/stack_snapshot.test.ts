import { describe, test, assert } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { gates } from '#routes/coherence/coherence.ts';
import { CHECK_COMMANDS } from '#routes/projects/check_lines.ts';
import { project_lens_sections, project_lens_size } from '#routes/projects/project_lens.ts';
import {
	class_gate_groups,
	label_in_sentence,
	project_columns,
	project_counts_text,
	project_pages,
	project_row,
	type ProjectPage
} from '#routes/projects/project_page.ts';
import { reads_place_count } from '#routes/projects/site_reads.ts';
import { project_views } from '#routes/projects/project_views.ts';
import { repo_class_ids, repo_classes } from '#routes/projects/repo_classes.ts';
import {
	class_repos,
	project_used_by,
	project_uses,
	snapshot_missing_projects,
	stack_actions,
	stack_facets,
	stack_snapshot,
	stack_statuses_used,
	stack_third_party
} from '#routes/projects/stack_data.ts';
import { stack_doc_paths } from '#routes/projects/stack_docs.ts';
import { crate_is_dev_only } from '#routes/projects/stack_edges.ts';
import {
	dep_edge_is_dev,
	dep_kinds,
	snapshot_notes,
	type StackRepo
} from '#routes/projects/stack_snapshot.ts';
import { stack_projects, stack_repos, type StackProject } from '#routes/stack_projects.ts';

const projects: ReadonlyArray<StackProject> = stack_projects;
const names = new Set(projects.map((p) => p.name));
const project_of = (name: string): StackProject => projects.find((p) => p.name === name)!;

// the siblings are not in CI, so this holds only what the committed file says of itself;
// the task's `--check` holds it to the repos where they are checked out
describe('stack_snapshot', () => {
	test('the date it was read is an ISO date', () => {
		assert.match(stack_snapshot.checked, /^\d{4}-\d{2}-\d{2}$/);
		assert.ok(!Number.isNaN(Date.parse(stack_snapshot.checked)));
	});

	test("it has every repo of every stack project, once, in the list's order", () => {
		assert.deepEqual(snapshot_missing_projects(), []);
		assert.deepEqual(
			stack_snapshot.repos.map((r) => r.repo),
			projects.flatMap((p) => [...p.repos])
		);
		for (const r of stack_snapshot.repos) {
			assert.ok(project_of(r.project).repos.includes(r.repo), `${r.repo} is not ${r.project}'s`);
			assert.ok(r.npm || r.cargo, `${r.repo} has neither manifest`);
		}
	});

	test('an edge joins two different stack projects through at least one package', () => {
		assert.ok(stack_snapshot.edges.length > 0);
		for (const e of stack_snapshot.edges) {
			const edge = `${e.from_repo} -> ${e.to}`;
			assert.ok(names.has(e.from) && names.has(e.to), edge);
			assert.notStrictEqual(e.from, e.to, edge);
			assert.ok(stack_repos.has(e.from_repo), edge);
			assert.ok(project_of(e.from).repos.includes(e.from_repo), `${edge}: not ${e.from}'s repo`);
			assert.ok(e.via.length > 0, edge);
			assert.deepEqual(e.via, e.via.toSorted(), edge);
			// only a crate has a source, and it always has one
			assert.strictEqual(e.source !== undefined, e.manifest === 'cargo', edge);
		}
	});

	// the pages key a table of edges by these
	test('a repo declares each project at most once per manifest', () => {
		const keys = stack_snapshot.edges.map((e) => `${e.from_repo}|${e.to}|${e.manifest}`);
		assert.strictEqual(new Set(keys).size, keys.length);
	});

	test('the edges are in the order the task writes them', () => {
		const sorted = stack_snapshot.edges.toSorted(
			(a, b) =>
				a.to.localeCompare(b.to, 'en') ||
				a.from_repo.localeCompare(b.from_repo, 'en') ||
				a.manifest.localeCompare(b.manifest, 'en')
		);
		assert.deepEqual(stack_snapshot.edges, sorted);
	});

	test('the edges outside the dev tables have no cycle', () => {
		const declared = stack_snapshot.edges.filter((e) => !dep_edge_is_dev(e));
		assert.ok(declared.length > 0);
		const uses: Map<string, Set<string>> = new Map();
		for (const e of declared) uses.set(e.from, (uses.get(e.from) ?? new Set()).add(e.to));
		const visiting: Set<string> = new Set();
		const done: Set<string> = new Set();
		const visit = (name: string, path: Array<string>): void => {
			if (done.has(name)) return;
			assert.ok(!visiting.has(name), `a cycle: ${[...path, name].join(' -> ')}`);
			visiting.add(name);
			for (const next of uses.get(name) ?? []) visit(next, [...path, name]);
			visiting.delete(name);
			done.add(name);
		};
		for (const name of names) visit(name, []);
	});
});

describe('stack_snapshot, what each repo declares and runs', () => {
	test('every repo was read at a commit', () => {
		for (const r of stack_snapshot.repos) assert.match(r.commit, /^[0-9a-f]{40}$/, r.repo);
	});

	test('a step is one command or one action, and only an action is pinned', () => {
		for (const r of stack_snapshot.repos) {
			for (const workflow of r.workflows) {
				const where = `${r.repo}/${workflow.file}`;
				assert.ok(workflow.on.length > 0, `${where} has no trigger`);
				assert.ok(workflow.jobs.length > 0, `${where} has no job`);
				for (const job of workflow.jobs) {
					assert.ok(job.steps.length > 0, `${where}: ${job.id} has no step`);
					for (const step of job.steps) {
						assert.notStrictEqual(step.run === undefined, step.uses === undefined, where);
						assert.strictEqual(step.pin !== undefined, step.uses !== undefined, where);
						// the ref is not kept, so an upgrade of an action does not move the snapshot
						if (step.pin !== 'local') assert.notInclude(step.uses ?? '', '@', where);
					}
				}
			}
		}
	});

	test('what a repo declares from outside is sorted, once per manifest, and never from a dev table', () => {
		const stack_packages = new Set(stack_snapshot.edges.flatMap((e) => e.via));
		for (const r of stack_snapshot.repos) {
			const keys = r.third_party.map((d) => `${d.name}|${d.manifest}`);
			assert.strictEqual(new Set(keys).size, keys.length, r.repo);
			assert.deepEqual(
				r.third_party.map((d) => d.name),
				r.third_party.map((d) => d.name).toSorted((a, b) => a.localeCompare(b, 'en')),
				r.repo
			);
			for (const d of r.third_party) {
				assert.notStrictEqual(d.kind, 'dev', `${r.repo}: ${d.name}`);
				assert.ok(!d.name.startsWith('@fuzdev/'), `${r.repo}: ${d.name}`);
				if (d.manifest === 'npm') assert.ok(!stack_packages.has(d.name), `${r.repo}: ${d.name}`);
			}
		}
	});

	test('a check line is a commented command at a line of the file', () => {
		for (const r of stack_snapshot.repos) {
			for (const line of r.check_lines ?? []) {
				assert.ok(line.line >= 1 && Number.isInteger(line.line), r.repo);
				assert.ok(line.command.trim() !== '' && line.comment.trim() !== '', r.repo);
			}
		}
	});

	test("a repo's docs are Markdown files of its own, sorted, each once", () => {
		for (const r of stack_snapshot.repos) {
			const paths = r.docs.map((doc) => doc.path);
			// the task's own rule keeps every one, so none is there that the rule would drop
			assert.deepEqual(stack_doc_paths(paths), paths, r.repo);
			assert.strictEqual(new Set(paths).size, paths.length, r.repo);
			assert.include(paths, 'CLAUDE.md', r.repo);
			// each repo keeps a symlink by this name to its `CLAUDE.md`
			assert.notInclude(paths, 'AGENTS.md', r.repo);
		}
	});

	// controls with known answers, so a view that silently lists nothing fails here
	test('the views over the snapshot find what is known to be there', () => {
		const third_party = stack_third_party();
		const svelte = third_party.find((use) => use.name === 'svelte' && use.manifest === 'npm');
		assert.ok(svelte && svelte.repos.some(({ repo }) => repo.repo === 'fuz_ui'));
		assert.ok(third_party[0]!.repos.length >= third_party.at(-1)!.repos.length);
		// the schema library's own invariant: it asks a consumer to install nothing
		const schema = stack_snapshot.repos.find((r) => r.repo === 'fuz_schema')!;
		assert.deepEqual(
			schema.third_party.filter((d) => d.manifest === 'npm'),
			[]
		);
		const checkout = stack_actions().find((action) => action.uses === 'actions/checkout');
		assert.ok(checkout && checkout.repos.length > 1);
	});
});

describe('repo classes', () => {
	const members = (id: (typeof repo_class_ids)[number]): Array<string> =>
		class_repos(id).map((r) => r.repo);

	test('each class has the members that are known to be in it, and not the ones known to be out', () => {
		assert.include(members('check_gro'), 'fuz_ui');
		assert.notInclude(members('check_gro'), 'tsv');
		// gro runs its own check through its built entry, `./dist/gro.js check`
		for (const id of ['check_gro', 'ci_gro_workspace', 'ci_gro_build', 'ci_gro_lint'] as const) {
			assert.include(members(id), 'gro');
		}
		// corpora checks the workspace in CI, without building, and has no exports map
		assert.include(members('ci_gro_workspace'), 'corpora');
		assert.notInclude(members('ci_gro_build'), 'corpora');
		assert.notInclude(members('ci_gro_exports'), 'corpora');
		assert.include(members('ci_gro_build'), 'fuz_ui');
		assert.include(members('ci_gro_exports'), 'fuz_ui');
		assert.include(members('ci_gro_lint'), 'fuz_ui');
		// a site is no library
		assert.notInclude(members('ci_gro_exports'), 'docs.fuz.dev');
		assert.include(members('cargo'), 'fuz');
		assert.notInclude(members('cargo'), 'fuz_ui');
		assert.include(members('no_ci'), 'blake3');
	});

	test('a class reads the commands a change is held to, and not a comment or a manual run', () => {
		const base = stack_snapshot.repos.find((r) => r.repo === 'fuz_ui')!;
		const with_step = (run: string, event = 'push', continue_on_error?: string): StackRepo => ({
			...base,
			workflows: [
				{
					file: 'check.yml',
					on: [{ event }],
					jobs: [{ id: 'build', runs_on: 'x', steps: [{ run, continue_on_error }] }]
				}
			]
		});
		const { ci_gro_workspace, ci_gro_build, ci_gro_lint } = repo_classes;
		assert.ok(ci_gro_workspace.has(with_step('npx gro check --workspace')));
		assert.ok(ci_gro_workspace.has(with_step('./dist/gro.js check --workspace')));
		assert.ok(!ci_gro_workspace.has(with_step('./dist/fgro.js check --workspace')));
		assert.ok(!ci_gro_workspace.has(with_step('npx gro check')));
		assert.ok(!ci_gro_workspace.has(with_step('# gro check --workspace runs elsewhere')));
		assert.ok(!ci_gro_workspace.has(with_step('npx gro check --workspace', 'workflow_dispatch')));
		assert.ok(!ci_gro_workspace.has(with_step('npx gro check --workspace', 'push', 'true')));
		assert.ok(ci_gro_build.has(with_step('npx gro check --workspace --build')));
		assert.ok(!ci_gro_build.has(with_step('npx gro check --build-only')));
		assert.ok(ci_gro_lint.has(with_step('npx gro check --workspace --build --lint')));
		assert.ok(!ci_gro_lint.has(with_step('npx gro check --workspace --build')));
	});

	test('a gate that speaks of a class names one with members', () => {
		const classed = gates.filter((g) => g.where_class !== undefined);
		assert.ok(classed.length > 0);
		for (const g of classed) assert.ok(class_repos(g.where_class!).length > 0, g.gate);
	});
});

describe('stack_facets', () => {
	test("it files this site's projects, in order, each under a layer, status and languages it defines", () => {
		assert.match(stack_facets.checked, /^\d{4}-\d{2}-\d{2}$/);
		assert.match(stack_facets.commit, /^[0-9a-f]{40}$/);
		assert.deepEqual(
			stack_facets.projects.map((p) => p.name),
			projects.map((p) => p.name)
		);
		const statuses = new Set(stack_facets.statuses.map((s) => s.id));
		const languages = new Set(stack_facets.languages.map((l) => l.id));
		for (const p of stack_facets.projects) {
			assert.include(stack_facets.layers, p.layer, p.name);
			assert.ok(statuses.has(p.status), p.name);
			for (const language of p.languages) assert.ok(languages.has(language), p.name);
			if (p.site !== null) assert.ok(URL.canParse(p.site), p.name);
		}
		// a layer with no project would be a heading over nothing
		for (const layer of stack_facets.layers) {
			assert.ok(
				stack_facets.projects.some((p) => p.layer === layer),
				layer
			);
		}
	});
});

describe('stack_statuses_used', () => {
	test("lists the statuses some project has, in the stack page's order, and no other", () => {
		const status = (id: string) => ({ id, label: id, description: `${id} described` });
		const project = (name: string, status_id: string) => ({
			name,
			layer: 'tooling',
			status: status_id,
			languages: [],
			site: null
		});
		const facets = {
			...stack_facets,
			statuses: [status('ready'), status('early'), status('planned')],
			projects: [project('a', 'early'), project('b', 'ready'), project('c', 'early')]
		};
		assert.deepEqual(
			stack_statuses_used(facets).map((s) => s.id),
			['ready', 'early']
		);
	});

	test('every status a project of the committed facets has is listed', () => {
		const used = stack_statuses_used().map((s) => s.id);
		for (const p of stack_facets.projects) assert.include(used, p.status, p.name);
	});
});

describe('project dependencies', () => {
	test("every edge is one project's use and another's consumer, strongest kind first", () => {
		let seen = 0;
		for (const project of projects) {
			for (const edges of [project_uses(project), project_used_by(project)]) {
				seen += edges.length;
				const kinds = edges.map((e) => dep_kinds.indexOf(e.kind));
				assert.deepEqual(
					kinds,
					kinds.toSorted((a, b) => a - b),
					project.name
				);
			}
		}
		assert.strictEqual(seen, stack_snapshot.edges.length * 2);
	});

	// a control with a known answer: gro is built with tsv, and no manifest depends on the template
	test('known edges are where they should be', () => {
		const find = (name: string) => project_pages.find((p) => p.project.name === name)!;
		assert.ok(find('tsv').used_by.some((e) => e.from === 'gro' && e.kind === 'runtime'));
		assert.ok(find('gro').uses.some((e) => e.to === 'tsv'));
		assert.deepEqual(find('fuz_template').used_by, []);
	});

	test('every project has a page whose sections include its repo commands', () => {
		for (const page of project_pages) {
			assert.ok('commands' in page.sections, page.project.name);
			assert.ok(page.facets, page.project.name);
		}
	});

	// a page lists its sections from one ordered list, so one the lens adds must be on it
	test('a page keeps every section its lens has', () => {
		for (const page of project_pages) {
			for (const id of Object.keys(project_lens_sections(page.lens))) {
				assert.ok(id in page.sections, `${page.project.name}: ${id}`);
			}
		}
	});

	test('a gate reaches a page by its class only when the lens does not already hold it', () => {
		const ui = project_pages.find((p) => p.project.name === 'fuz_ui')!;
		assert.ok(ui.class_gates.length > 0);
		assert.ok('gates' in ui.sections);
		for (const page of project_pages) {
			for (const { gate } of page.class_gates) {
				assert.notInclude(page.lens.gates, gate, page.project.name);
			}
		}
	});

	// what each section of a project's page lists, as the page's markup iterates it: a
	// section the summary does not count (third-party code, the check script and CI) is absent
	const page_lists = ({
		used_by,
		uses,
		class_gates,
		lens
	}: ProjectPage): Record<string, number> => ({
		used_by: new Set(used_by.map((edge) => edge.from)).size,
		uses: new Set(uses.map((edge) => edge.to)).size,
		opening: lens.intro.length,
		holds: lens.failures.length + lens.holds.length,
		oracles: lens.comparisons.length,
		gates: class_gates.length + lens.gates.length + lens.gate_gaps.length,
		actions: lens.kept_actions.length,
		moved: lens.moved_rules.length,
		values:
			lens.stated_orders.length +
			lens.decisions.length +
			lens.passes.length +
			lens.shortfalls.length +
			lens.contexts.length +
			lens.passage_evidence.length,
		verify: lens.verifications.length
	});

	// the index's table has a cell for each column, so a count is never dropped between the two
	test("a project's row of the index is its counts by section, and what the site reads of it", () => {
		const ids = project_columns.map((column) => column.id);
		assert.strictEqual(new Set(ids).size, ids.length);
		for (const page of project_pages) {
			const name = page.project.name;
			const row = project_row(page);
			assert.deepEqual(Object.keys(row), ids, name);
			let from_counts = 0;
			for (const column of project_columns) {
				const cell = row[column.id]!;
				if (column.section === 'reads') continue;
				from_counts += cell.count;
				assert.ok((cell.dev ?? 0) <= cell.count, `${name}: ${column.id}`);
				// a column leads to a section the page has, where it counts anything
				if (cell.count > 0) assert.ok(page.sections[column.section], `${name}: ${column.id}`);
			}
			assert.strictEqual(
				from_counts,
				// the table leaves out the paragraphs of the coherence opening
				page.counts.reduce((sum, c) => sum + (c.section === 'opening' ? 0 : c.count), 0),
				name
			);
			assert.strictEqual(
				row.cited!.count,
				page.reads.reduce((sum, reads) => sum + reads_place_count(reads), 0),
				name
			);
			assert.strictEqual(
				row.probes!.count,
				page.reads.reduce((sum, reads) => sum + reads.probes.length, 0),
				name
			);
			assert.strictEqual(page.reads.length > 0, page.sections.reads !== undefined, name);
		}
	});

	// the index shows these counts, so each is held to what the project's page lists
	test("a page's counts are what its sections list, with none left out", () => {
		// what the site reads of a repo is counted apart, in the row's own two columns
		const uncounted = new Set(['third_party', 'commands', 'docs', 'reads']);
		for (const page of project_pages) {
			const name = page.project.name;
			const counted: Record<string, number> = {};
			for (const { section, count } of page.counts) {
				assert.ok(count > 0, `${name}: ${section}`);
				counted[section] = (counted[section] ?? 0) + count;
			}
			const lists = Object.fromEntries(
				Object.entries(page_lists(page)).filter(([, count]) => count > 0)
			);
			assert.deepEqual(counted, lists, name);
			// a section of the page is counted, and a count is of a section the page has
			assert.deepEqual(
				Object.keys(counted).sort(),
				Object.keys(page.sections)
					.filter((id) => !uncounted.has(id))
					.sort(),
				name
			);
			// the dev part of a dependency side: the projects no edge declares more strongly
			const sides = [
				['used_by', page.used_by, 'from'],
				['uses', page.uses, 'to']
			] as const;
			for (const [section, edges, side] of sides) {
				const strong = new Set(edges.filter((e) => !dep_edge_is_dev(e)).map((e) => e[side]));
				const dev_only = new Set(edges.map((e) => e[side]).filter((p) => !strong.has(p)));
				const counted_dev = page.counts.find((c) => c.section === section)?.dev ?? 0;
				assert.strictEqual(counted_dev, dev_only.size, `${name}: ${section}`);
			}
			// every record the lens holds is counted once, whatever kinds the lens gains
			const records = page.counts
				.filter(({ section }) => section !== 'used_by' && section !== 'uses')
				.reduce((sum, { count }) => sum + count, 0);
			assert.strictEqual(records, project_lens_size(page.lens) + page.class_gates.length, name);
		}
	});

	// gates that reach a page by a class of repos alone are in no lens, so they are counted apart
	test('a page that gates reach only by a class of repos still counts them', () => {
		const reached = project_pages.filter(
			(p) => p.class_gates.length > 0 && p.lens.gates.length + p.lens.gate_gaps.length === 0
		);
		assert.ok(reached.length > 0, 'no page has only class gates, so nothing was checked');
		for (const page of reached) {
			const gate_entries = page.counts.find((c) => c.section === 'gates');
			assert.strictEqual(gate_entries?.count, page.class_gates.length, page.project.name);
			assert.match(project_counts_text(page.counts), /\d gate entr/, page.project.name);
		}
	});

	test('gates by class are grouped by the repos they hold, each gate once', () => {
		for (const page of project_pages) {
			const groups = class_gate_groups(page.class_gates);
			assert.sameMembers(
				groups.flatMap((group) => group.gates),
				page.class_gates.map(({ gate }) => gate),
				page.project.name
			);
			for (const { repos, gates: grouped } of groups) {
				for (const gate of grouped) {
					assert.deepEqual(page.class_gates.find((c) => c.gate === gate)!.repos, repos);
				}
			}
		}
	});

	test('counts read as a number and its noun, singular for one', () => {
		assert.strictEqual(
			project_counts_text([
				{ section: 'used_by', count: 1, one: 'consumer', many: 'consumers' },
				{ section: 'gates', count: 2, one: 'gate entry', many: 'gate entries' }
			]),
			'1 consumer, 2 gate entries'
		);
		assert.strictEqual(project_counts_text([]), '');
	});

	test('a side of the dependencies says its dev ones apart', () => {
		const side = { section: 'used_by', one: 'consumer', many: 'consumers' } as const;
		assert.strictEqual(
			project_counts_text([{ ...side, count: 17, dev: 12 }]),
			'5 consumers, 12 more for development'
		);
		assert.strictEqual(
			project_counts_text([{ ...side, count: 2, dev: 1 }]),
			'1 consumer, 1 more for development'
		);
		assert.strictEqual(
			project_counts_text([{ ...side, count: 3, dev: 3 }]),
			'3 consumers for development'
		);
		assert.strictEqual(project_counts_text([{ ...side, count: 4, dev: 0 }]), '4 consumers');
	});

	test('no stack-wide page takes a route a project would', () => {
		for (const view of project_views) {
			assert.ok(!names.has(view.path.slice('/projects/'.length)), view.path);
		}
	});

	// the sidebar and a page's own column link these anchors, so each must be in the markup
	test('a page has a heading for every section it lists', () => {
		const page_source = (route: string): string =>
			readFileSync(join(process.cwd(), 'src/routes', route, '+page.svelte'), 'utf8');
		for (const view of project_views) {
			const source = page_source(view.path);
			for (const id of Object.keys(view.sections)) {
				assert.include(source, `id="${id}"`, `${view.path}#${id}`);
			}
		}
		const project_source = page_source('/projects/[name]');
		const ids = new Set(project_pages.flatMap((page) => Object.keys(page.sections)));
		assert.ok(ids.size > 0);
		for (const id of ids) assert.include(project_source, `id="${id}"`, id);
	});
});

describe('label_in_sentence', () => {
	test('lowercases the first letter, and leaves an initialism as written', () => {
		assert.strictEqual(label_in_sentence('Every change'), 'every change');
		assert.strictEqual(label_in_sentence('Release log'), 'release log');
		assert.strictEqual(label_in_sentence('CI'), 'CI');
		assert.strictEqual(label_in_sentence('WASM loaded by a page'), 'WASM loaded by a page');
		assert.strictEqual(label_in_sentence(''), '');
	});
});

// a note is a sentence a page shows about how the snapshot is read, so the parts of it
// that name a rule are held to the code that applies the rule
describe('snapshot_notes', () => {
	test('the check lines note names every command the rule takes', () => {
		for (const command of CHECK_COMMANDS) assert.include(snapshot_notes.check_lines, command);
	});

	test('the third-party note names what marks a crate as tooling', () => {
		for (const mark of ['xtask', 'testing_*', 'dev_only', 'package.metadata.fuz_audit']) {
			assert.include(snapshot_notes.third_party, mark);
		}
		assert.ok(crate_is_dev_only({ name: 'xtask' }));
		assert.ok(crate_is_dev_only({ name: 'testing_server' }));
		assert.ok(crate_is_dev_only({ name: 'bench', metadata: { fuz_audit: { dev_only: true } } }));
		assert.ok(!crate_is_dev_only({ name: 'bench' }));
	});

	test('the tables note is true of this site: it declares every stack project as dev', () => {
		assert.include(snapshot_notes.tables, 'as this site does');
		const declared = stack_snapshot.edges.filter((e) => e.from_repo === 'docs.fuz.dev');
		assert.ok(declared.length > 0);
		for (const e of declared) assert.ok(dep_edge_is_dev(e), e.to);
		const site = stack_snapshot.repos.find((r) => r.repo === 'docs.fuz.dev')!;
		assert.deepEqual(site.third_party, []);
	});
});
