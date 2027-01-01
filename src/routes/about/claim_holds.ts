/**
 * The three things that can back a record of a data page, strongest first,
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
			'A test of this repo or its evidence task fails when a repo no longer matches the probe.'
	},
	link: {
		label: 'A link only',
		meaning:
			'The evidence task resolves each link to a file of a stack repo or a page of this site, with the Markdown heading the link names. The gate also resolves the links to this site. Nothing checks a link to any other site. A link shows only that the document exists.'
	},
	none: {
		label: 'Neither',
		meaning: 'No machine checks it. Only review does.'
	}
};

/** Counts that start at nothing, for a sum. */
export const claim_counts_empty = (): Record<ClaimHold, number> => ({ probe: 0, link: 0, none: 0 });
