/**
 * The gates and the oracle comparisons counted by when each runs, for the
 * index of the gates page, of the oracles page, and of the page that sets
 * both on one axis. Computed, so a count is corrected on the row it counts.
 * It reads the coherence data alone: what needs the snapshot of the repos is
 * in `project_runs.ts`.
 *
 * @module
 */

import {
	gates,
	oracle_comparisons,
	run_when_ids,
	run_whens,
	type Gate,
	type OracleComparison,
	type RunWhenId
} from './coherence.ts';

/** How many of something run at each time. */
export type RunCounts = Record<RunWhenId, number>;

const run_counts_empty = (): RunCounts =>
	Object.fromEntries(run_when_ids.map((when) => [when, 0])) as RunCounts;

/** The gates that run at each time, soonest first, leaving out a time with none. */
export const gate_groups: Array<{ when: RunWhenId; gates: Array<Gate> }> = run_when_ids
	.map((when) => ({ when, gates: gates.filter((gate) => gate.runs === when) }))
	.filter((group) => group.gates.length > 0);

/** The gates page's sections: each time a gate runs at, by its anchor, and then the CI gaps. */
export const gates_sections: Record<string, string> = {
	...Object.fromEntries(gate_groups.map((group) => [group.when, run_whens[group.when].label])),
	gaps: 'CI gaps'
};

/** How many gates run at each time. */
export const gate_run_counts = (list: ReadonlyArray<Gate> = gates): RunCounts => {
	const counts = run_counts_empty();
	for (const gate of list) counts[gate.runs]++;
	return counts;
};

/** How many comparisons have a part that runs at each time. A comparison with parts at two times counts at both. */
export const comparison_run_counts = (
	list: ReadonlyArray<OracleComparison> = oracle_comparisons
): RunCounts => {
	const counts = run_counts_empty();
	for (const comparison of list) for (const run of comparison.runs) counts[run.when]++;
	return counts;
};
