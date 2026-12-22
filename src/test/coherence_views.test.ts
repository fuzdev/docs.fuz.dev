import { describe, test, assert } from 'vitest';

import {
	failure_holds,
	failures,
	family_failures,
	family_ids,
	gate_id,
	gates,
	kept_action_id,
	kept_actions,
	moved_rule_id,
	moved_rules,
	oracle_comparison_id,
	oracle_comparison_owner,
	oracle_comparisons,
	rung_ids,
	run_when_ids
} from '#routes/coherence/coherence.ts';
import { grid_summary } from '#routes/coherence/grid_summary.ts';
import { oracle_sections } from '#routes/coherence/oracle_groups.ts';
import { project_gates, project_runs, runs_sections } from '#routes/coherence/project_runs.ts';
import {
	comparison_run_counts,
	gate_groups,
	gate_run_counts,
	gates_sections
} from '#routes/coherence/run_counts.ts';
import {
	RUNG_BLANK_ID,
	rung_blank_failures,
	rung_cell_ids,
	rung_families,
	rung_page_sections,
	rung_tally,
	rung_tally_text,
	type RungTally
} from '#routes/coherence/rung_tally.ts';
import { record_mentions_project } from '#routes/projects/project_mention.ts';
import { stack_projects, type StackProject } from '#routes/stack_projects.ts';

const sum = (counts: Record<string, number>): number =>
	Object.values(counts).reduce((total, count) => total + count, 0);

// a page links a record by these, and a skill page links back by them
describe('record anchors', () => {
	const pages: Record<string, Array<string>> = {
		gates: gates.map(gate_id),
		oracles: oracle_comparisons.map(oracle_comparison_id),
		actions: kept_actions.map(kept_action_id),
		moved: moved_rules.map(moved_rule_id)
	};

	test('each is usable as an anchor, and distinct on its page', () => {
		for (const [page, ids] of Object.entries(pages)) {
			assert.ok(ids.length > 0, page);
			for (const id of ids) assert.match(id, /^[a-z][\w-]*$/, `${page}: ${id}`);
			assert.strictEqual(new Set(ids).size, ids.length, page);
		}
	});

	test('none is a section of its page, whose heading has an anchor too', () => {
		for (const id of pages.gates!) assert.ok(!(id in gates_sections), id);
		for (const id of pages.oracles!) assert.ok(!(id in oracle_sections), id);
	});
});

describe('rung_tally', () => {
	test("a rung's tally counts every failure once", () => {
		for (const rung of rung_ids) {
			assert.strictEqual(sum(rung_tally(rung)), failures.length, rung);
		}
	});

	test('the tallies together are the grid: every hold, and every blank cell', () => {
		const held = failures.reduce((total, failure) => total + failure_holds(failure).length, 0);
		let counted = 0;
		let blank = 0;
		for (const rung of rung_ids) {
			const tally = rung_tally(rung);
			counted += tally.throughout + tally.in_places + tally.unreachable;
			blank += tally.blank;
		}
		assert.strictEqual(counted, held);
		assert.strictEqual(counted + blank, failures.length * rung_ids.length);
	});

	test("a rung's page has a section for each family it holds a failure of, and one for its blanks", () => {
		for (const rung of rung_ids) {
			const held = rung_families(rung);
			const blank = rung_blank_failures(rung);
			// every failure is under its family or among the blanks, and never both
			assert.strictEqual(
				held.reduce((total, group) => total + group.held.length, 0) + blank.length,
				failures.length,
				rung
			);
			for (const failure of blank) assert.strictEqual(failure.holds[rung], undefined, failure.id);
			assert.deepEqual(
				Object.keys(rung_page_sections(rung)),
				[...held.map((group) => group.family), ...(blank.length > 0 ? [RUNG_BLANK_ID] : [])],
				rung
			);
			assert.strictEqual(blank.length, rung_tally(rung).blank, rung);
		}
		assert.ok(!(family_ids as Array<string>).includes(RUNG_BLANK_ID));
	});

	test('the text names each kind of cell a rung has, and no kind it has none of', () => {
		const tally: RungTally = { throughout: 2, in_places: 0, unreachable: 1, blank: 3 };
		assert.strictEqual(rung_tally_text(tally), '2 throughout, 1 out of reach, 3 nothing aimed');
		assert.deepEqual([...rung_cell_ids], ['throughout', 'in_places', 'unreachable', 'blank']);
	});
});

describe('run counts', () => {
	test('the groups hold every gate once, soonest first, and no group is empty', () => {
		assert.deepEqual(
			gate_groups.flatMap((group) => group.gates),
			gates
		);
		const times = gate_groups.map((group) => run_when_ids.indexOf(group.when));
		assert.deepEqual(
			times,
			times.toSorted((a, b) => a - b)
		);
		for (const group of gate_groups) assert.ok(group.gates.length > 0, group.when);
	});

	test("the gates page's sections are its groups and then the CI gaps", () => {
		assert.deepEqual(Object.keys(gates_sections), [
			...gate_groups.map((group) => group.when),
			'gaps'
		]);
	});

	test('a gate counts once, and a comparison at each time a part of it runs', () => {
		assert.strictEqual(sum(gate_run_counts()), gates.length);
		assert.strictEqual(
			sum(comparison_run_counts()),
			oracle_comparisons.reduce((total, comparison) => total + comparison.runs.length, 0)
		);
	});
});

describe('project_runs', () => {
	const runs = project_runs();
	const projects: ReadonlyArray<StackProject> = stack_projects;

	test("the projects are in the stack page's order, each with something that runs", () => {
		const order = runs.map((r) => projects.indexOf(r.project));
		assert.deepEqual(
			order,
			order.toSorted((a, b) => a - b)
		);
		for (const r of runs) {
			assert.ok(r.gates.length + r.comparisons.length > 0, r.project.name);
			assert.strictEqual(
				sum(r.counts),
				r.gates.length + r.comparisons.reduce((total, c) => total + c.runs.length, 0),
				r.project.name
			);
		}
		assert.deepEqual(
			Object.keys(runs_sections()),
			runs.map((r) => r.project.name)
		);
	});

	test('every comparison is under the one project whose output it checks', () => {
		for (const comparison of oracle_comparisons) {
			const under = runs.filter((r) => r.comparisons.includes(comparison));
			assert.deepEqual(
				under.map((r) => r.project),
				[oracle_comparison_owner(comparison)],
				comparison.project
			);
		}
	});

	// a gate's page of a project lists a gate that names it, so the axis of time must too
	test('a gate that names a project is among the gates that hold it', () => {
		for (const project of projects) {
			const held_by = project_gates(project);
			for (const gate of gates) {
				if (record_mentions_project(gate, project)) {
					assert.include(held_by, gate, `${project.name}: ${gate.gate}`);
				}
			}
		}
	});

	test('every gate holds some project', () => {
		for (const gate of gates) {
			// the site's own evidence check names no project in its words, and is this site's
			assert.ok(
				projects.some((project) => project_gates(project).includes(gate)),
				gate.gate
			);
		}
	});
});

describe('grid_summary', () => {
	const grid = grid_summary();

	test('it has every failure by family, a cell for each rung, and nothing of what a hold says', () => {
		assert.deepEqual(
			grid.rungs.map((rung) => rung.id),
			rung_ids
		);
		assert.deepEqual(
			grid.families.map((family) => family.id),
			family_ids
		);
		for (const family of grid.families) {
			const rows = family_failures(family.id);
			assert.deepEqual(
				family.rows.map((row) => row.id),
				rows.map((failure) => failure.id)
			);
			family.rows.forEach((row, index) => {
				const failure = rows[index]!;
				assert.deepEqual(
					row.cells.map((cell) => cell?.status ?? null),
					rung_ids.map((rung) => failure.holds[rung]?.status ?? null),
					failure.id
				);
				for (const cell of row.cells) {
					if (cell) assert.deepEqual(Object.keys(cell).sort(), ['label', 'status']);
				}
			});
		}
	});
});
