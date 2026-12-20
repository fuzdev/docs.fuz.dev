/**
 * What holds the claims of the site's data pages, counted: for each kind of
 * record on `/coherence`, `/values`, `/verify` and `/glossary`, how many carry
 * a probe, how many only a link, and how many neither, beside each page's own
 * dates and review flags. Computed from the data files, so the page that
 * renders it makes no claim the data does not.
 *
 * A record is searched whole, as the project lens searches it: a probe
 * anywhere in it counts, and so does a link in any of its strings.
 *
 * @module
 */

import * as coherence from '#routes/coherence/coherence.ts';
import {
	coherence_gaps_page,
	coherence_index_path,
	coherence_inventory_pages
} from '#routes/coherence/coherence_pages.ts';
import * as glossary from '#routes/glossary/glossary.ts';
import { record_probe_repos, record_strings } from '#routes/projects/project_lens.ts';
import * as values from '#routes/values/values.ts';
import * as verify from '#routes/verify/verify.ts';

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

/** A route of a data page, literal so `resolve` accepts it. */
export type ClaimPath =
	| typeof coherence_index_path
	| typeof coherence_gaps_page.path
	| (typeof coherence_inventory_pages)[keyof typeof coherence_inventory_pages]['path']
	| '/values'
	| '/verify'
	| '/glossary';

/** One kind of record of a data page, counted by what holds each. */
export interface ClaimKind {
	label: string;
	/** The route that shows the records, and the anchor there when they share one. */
	path: ClaimPath;
	anchor?: string;
	counts: Record<ClaimHold, number>;
	total: number;
}

/** One data page's records, with its own dates and review state. */
export interface ClaimSection {
	name: string;
	path: ClaimPath;
	written_by: string;
	claims_checked: string;
	/** How far the maintainer's review has gone, in the units the page keeps its flags in. */
	reviewed: { done: number; of: number; unit: string };
	kinds: Array<ClaimKind>;
	counts: Record<ClaimHold, number>;
	total: number;
}

/** What holds one record: a probe anywhere in it, else a link in any of its strings. */
export const claim_hold_of = (record: unknown): ClaimHold => {
	if (record_probe_repos(record).length > 0) return 'probe';
	return record_strings(record).some((text) => text.includes('](')) ? 'link' : 'none';
};

const count_holds = (records: ReadonlyArray<unknown>): Record<ClaimHold, number> => {
	const counts: Record<ClaimHold, number> = { probe: 0, link: 0, none: 0 };
	for (const record of records) counts[claim_hold_of(record)]++;
	return counts;
};

const kind = (
	label: string,
	place: { path: ClaimPath; anchor?: string },
	records: ReadonlyArray<unknown>
): ClaimKind => ({ label, ...place, counts: count_holds(records), total: records.length });

const section = (
	meta: Omit<ClaimSection, 'kinds' | 'counts' | 'total'>,
	kinds: Array<ClaimKind>
): ClaimSection => {
	const listed = kinds.filter((k) => k.total > 0);
	const counts: Record<ClaimHold, number> = { probe: 0, link: 0, none: 0 };
	for (const k of listed) for (const hold of claim_holds) counts[hold] += k.counts[hold];
	return { ...meta, kinds: listed, counts, total: listed.reduce((sum, k) => sum + k.total, 0) };
};

const whole_page = (done: boolean): ClaimSection['reviewed'] => ({
	done: done ? 1 : 0,
	of: 1,
	unit: 'page'
});

const coherence_holds = coherence.failures.flatMap((failure) => coherence.failure_holds(failure));

/** Every data page, in the site's order, each kind of its records counted. */
export const claim_sections: Array<ClaimSection> = [
	section(
		{
			name: 'coherence',
			path: coherence_index_path,
			written_by: coherence.written_by,
			claims_checked: coherence.claims_checked,
			reviewed: {
				done: coherence.failures.filter((failure) => failure.reviewed).length,
				of: coherence.failures.length,
				unit: 'failure row'
			}
		},
		[
			kind('Paragraphs of the opening', { path: coherence_index_path }, coherence.intro),
			kind(
				'Holds',
				{ path: coherence_index_path, anchor: 'grid' },
				coherence_holds.filter(({ hold }) => hold.status !== 'unreachable').map(({ hold }) => hold)
			),
			kind(
				'Rungs out of reach',
				{ path: coherence_gaps_page.path },
				coherence_holds.filter(({ hold }) => hold.status === 'unreachable').map(({ hold }) => hold)
			),
			kind(
				coherence_inventory_pages.moved.title,
				{ path: coherence_inventory_pages.moved.path },
				coherence.moved_rules
			),
			kind(
				coherence_inventory_pages.oracles.title,
				{ path: coherence_inventory_pages.oracles.path },
				coherence.oracle_comparisons
			),
			kind(
				coherence_inventory_pages.actions.title,
				{ path: coherence_inventory_pages.actions.path },
				coherence.kept_actions
			),
			kind(
				coherence_inventory_pages.gates.title,
				{ path: coherence_inventory_pages.gates.path },
				coherence.gates
			),
			kind(
				'CI gaps',
				{ path: coherence_inventory_pages.gates.path, anchor: 'gaps' },
				coherence.gate_gaps
			)
		]
	),
	section(
		{
			name: 'values',
			path: '/values',
			written_by: values.written_by,
			claims_checked: values.claims_checked,
			reviewed: whole_page(values.reviewed)
		},
		[
			kind('The purpose, the method and efficiency', { path: '/values' }, [
				values.headword,
				values.method,
				values.efficiency
			]),
			kind(
				'What each value means and asks',
				{ path: '/values', anchor: 'values' },
				values.values.map((value) => [value.means, value.question])
			),
			kind(
				'Decisions that pass a value',
				{ path: '/values', anchor: 'values' },
				values.values.flatMap((value) => value.passes)
			),
			kind(
				'Where the stack falls short',
				{ path: '/values', anchor: 'values' },
				values.values.flatMap((value) => value.shortfalls)
			),
			kind('Stated orders', { path: '/values', anchor: 'orders' }, values.stated_orders),
			kind('Performance by context', { path: '/values', anchor: 'contexts' }, values.contexts),
			kind('Decisions', { path: '/values', anchor: 'decisions' }, values.decisions)
		]
	),
	section(
		{
			name: 'verify',
			path: '/verify',
			written_by: verify.written_by,
			claims_checked: verify.claims_checked,
			reviewed: whole_page(verify.reviewed)
		},
		[
			kind(
				'What passing a check shows',
				{ path: '/verify' },
				verify.checks.map((check) => check.shows)
			),
			kind(
				'Where a check is built',
				{ path: '/verify' },
				verify.checks.flatMap((check) => check.built)
			),
			kind(
				'What a check leaves out',
				{ path: '/verify' },
				verify.checks.flatMap((check) => check.limits)
			)
		]
	),
	section(
		{
			name: 'glossary',
			path: '/glossary',
			written_by: glossary.written_by,
			claims_checked: glossary.claims_checked,
			reviewed: whole_page(glossary.reviewed)
		},
		[kind('Definitions', { path: '/glossary' }, glossary.glossary_terms)]
	)
];
