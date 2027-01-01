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
	oracle_comparisons,
	rung_ids,
	run_when_ids
} from '#routes/coherence/coherence.ts';
import { grid_summary } from '#routes/coherence/grid_summary.ts';
import { oracle_sections } from '#routes/coherence/oracle_groups.ts';
import {
	comparison_run_counts,
	gate_groups,
	gate_run_counts,
	gates_sections
} from '#routes/coherence/run_counts.ts';
import {
	rung_cell_ids,
	rung_tally,
	rung_tally_text,
	type RungTally
} from '#routes/coherence/rung_tally.ts';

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
