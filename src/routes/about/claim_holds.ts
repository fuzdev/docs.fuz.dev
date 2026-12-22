/**
 * The three things that can hold a record of a data page, strongest first,
 * with what each means. Apart from `claims_summary.ts` so a component that
 * draws the counts loads these few words and not the data files the counts
 * are computed from.
 *
 * @module
 */

/** The strongest thing that holds a record: a probe, else a link, else nothing a machine checks. */
export type ClaimHold = 'probe' | 'link' | 'none';

export const claim_holds = ['probe', 'link', 'none'] as const satisfies ReadonlyArray<ClaimHold>;

/** What each column of the counts means, for a legend. */
export const claim_hold_labels: Record<ClaimHold, { label: string; meaning: string }> = {
	probe: {
		label: 'A probe',
		meaning:
			'A check script or a CI step of a repo must have a string or must not have it, or a file must exist and may have to hold a string, for the record to stand. A test of this repo or its evidence task fails when that is not so.'
	},
	link: {
		label: 'A link only',
		meaning:
			'A link to a file of a stack repo is resolved by the evidence task, and one to a page of this site by the gate too, each with the Markdown heading it names. A link to another site is not checked. That the document exists is all a link shows.'
	},
	none: {
		label: 'Neither',
		meaning: 'Nothing a machine checks. Only review holds it.'
	}
};

/** Counts that start at nothing, for a sum. */
export const claim_counts_empty = (): Record<ClaimHold, number> => ({ probe: 0, link: 0, none: 0 });
