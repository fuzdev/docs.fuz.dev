/**
 * The coherence grid reduced to its marks: each failure by family, with the
 * status of its hold at each rung and nothing of what the hold says. For a
 * page that shows the grid in small and should not ship the section's data.
 *
 * @module
 */

import {
	families,
	family_failures,
	family_ids,
	hold_status_ids,
	hold_statuses,
	rung_ids,
	rungs,
	type FamilyId,
	type HoldStatusId,
	type RungId
} from './coherence.ts';
import { coherence_family_paths } from './coherence_pages.ts';

/** One failure's row: its name, and its cell at each rung in ladder order, `null` where it is blank. */
export interface GridSummaryRow {
	id: string;
	name: string;
	cells: Array<{ status: HoldStatusId; label: string } | null>;
}

/** The grid's marks, by family, with the rungs that head its columns and the statuses its legend names. */
export interface GridSummary {
	rungs: Array<{ id: RungId; label: string }>;
	/** In the legend's order. */
	statuses: Array<{ id: HoldStatusId; label: string }>;
	families: Array<{
		id: FamilyId;
		label: string;
		path: (typeof coherence_family_paths)[FamilyId];
		rows: Array<GridSummaryRow>;
	}>;
}

/** The grid as its marks. */
export const grid_summary = (): GridSummary => ({
	rungs: rung_ids.map((id) => ({ id, label: rungs[id].label })),
	statuses: hold_status_ids.map((id) => ({ id, label: hold_statuses[id].label })),
	families: family_ids.map((id) => ({
		id,
		label: families[id].label,
		path: coherence_family_paths[id],
		rows: family_failures(id).map((failure) => ({
			id: failure.id,
			name: failure.name,
			cells: rung_ids.map((rung) => {
				const hold = failure.holds[rung];
				return hold ? { status: hold.status, label: hold.label } : null;
			})
		}))
	}))
});
