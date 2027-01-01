/**
 * The grid counted down a column: for one rung, how many failures it holds
 * throughout, how many in places, how many it cannot hold, and how many have
 * nothing aimed at them there. For the grid's last row and the ladder's page.
 * Computed, so a count is corrected on the hold.
 *
 * @module
 */

import {
	failures,
	hold_status_ids,
	hold_statuses,
	type Failure,
	type HoldStatusId,
	type RungId
} from './coherence.ts';

/** What a cell of the grid is: a hold's status, or blank. */
export type RungCellId = HoldStatusId | 'blank';

/** In the order a tally lists them: the statuses in the legend's order, then blank. */
export const rung_cell_ids: ReadonlyArray<RungCellId> = [...hold_status_ids, 'blank'];

/** What a blank cell is called beside the statuses. */
export const BLANK_CELL_LABEL = 'Nothing aimed';

/** A cell's label, as the legend gives a status's. */
export const rung_cell_label = (cell: RungCellId): string =>
	cell === 'blank' ? BLANK_CELL_LABEL : hold_statuses[cell].label;

/** How many failures have each kind of cell at one rung. */
export type RungTally = Record<RungCellId, number>;

/** One rung's column of the grid, counted. */
export const rung_tally = (rung: RungId, rows: ReadonlyArray<Failure> = failures): RungTally => {
	const tally: RungTally = { throughout: 0, in_places: 0, unreachable: 0, blank: 0 };
	for (const failure of rows) tally[failure.holds[rung]?.status ?? 'blank']++;
	return tally;
};

/** A tally as a few words, leaving out a kind of cell the rung has none of: "10 throughout, 3 in places". */
export const rung_tally_text = (tally: RungTally): string =>
	rung_cell_ids
		.filter((cell) => tally[cell] > 0)
		.map((cell) => `${tally[cell]} ${rung_cell_label(cell).toLowerCase()}`)
		.join(', ');
