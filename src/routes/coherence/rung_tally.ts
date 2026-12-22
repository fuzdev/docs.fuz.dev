/**
 * The grid counted down a column: for one rung, how many failures it holds
 * throughout, how many in places, how many it cannot hold, and how many have
 * nothing aimed at them there. For the grid's last row, the ladder's page,
 * and each rung's page. Computed, so a count is corrected on the hold.
 *
 * @module
 */

import {
	failure_blank_rungs,
	failures,
	families,
	family_failures,
	family_ids,
	hold_status_ids,
	hold_statuses,
	type Failure,
	type FamilyId,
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

/** The anchor and title of the section of a rung's page that lists the failures it has nothing aimed at. */
export const RUNG_BLANK_ID = 'blank';
export const RUNG_BLANK_TITLE = 'Nothing aimed at this rung';

/** The families with a hold at a rung, in the grid's order, each with the failures it holds there. */
export const rung_families = (rung: RungId): Array<{ family: FamilyId; held: Array<Failure> }> =>
	family_ids
		.map((family) => ({
			family,
			held: family_failures(family).filter((failure) => failure.holds[rung] !== undefined)
		}))
		.filter((group) => group.held.length > 0);

/** The failures a rung has nothing aimed at, in the grid's order. */
export const rung_blank_failures = (rung: RungId): Array<Failure> =>
	failures.filter((failure) => failure_blank_rungs(failure).includes(rung));

/** A rung's page's sections: each family it holds a failure of, by the family's id, and last its blank cells. */
export const rung_page_sections = (rung: RungId): Record<string, string> => ({
	...Object.fromEntries(rung_families(rung).map(({ family }) => [family, families[family].label])),
	...(rung_blank_failures(rung).length > 0 ? { [RUNG_BLANK_ID]: RUNG_BLANK_TITLE } : {})
});
