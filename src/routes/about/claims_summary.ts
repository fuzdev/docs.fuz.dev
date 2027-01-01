/**
 * What holds the claims of the site's data pages, counted: for each kind of
 * record on `/coherence`, `/values`, `/verify` and `/glossary`, how many carry
 * a probe, how many only a link, and how many neither, beside each page's own
 * dates and review flags, and the records that nothing holds, each by name.
 * Computed from the data files, so the page that renders it makes no claim
 * the data does not.
 *
 * A record is searched whole, as the project lens searches it: a probe
 * anywhere in it counts, and so does a link in any of its strings.
 *
 * @module
 */

import * as coherence from '#routes/coherence/coherence.ts';
import {
	coherence_family_paths,
	coherence_gaps_page,
	coherence_index_path,
	coherence_inventory_pages
} from '#routes/coherence/coherence_pages.ts';
import type { DataPagePath } from '#routes/data_pages.ts';
import * as glossary from '#routes/glossary/glossary.ts';
import { record_probe_repos, record_strings } from '#routes/projects/project_mention.ts';
import * as values from '#routes/values/values.ts';
import * as verify from '#routes/verify/verify.ts';

import { claim_counts_empty, claim_holds, type ClaimHold } from './claim_holds.ts';

/** Where a page shows a record or a kind of record: its route, and its anchor there when it has one. */
export interface ClaimPlace {
	path: DataPagePath;
	anchor?: string;
}

/** A record that nothing a machine checks holds, as a reader would name it, and where it is shown. */
export interface ClaimUnheld extends ClaimPlace {
	label: string;
}

/** One kind of record of a data page, counted by what holds each. */
export interface ClaimKind extends ClaimPlace {
	label: string;
	counts: Record<ClaimHold, number>;
	total: number;
	/** The records of this kind that neither a probe nor a link holds, in page order. */
	unheld: Array<ClaimUnheld>;
}

/** One data page's records, with its own dates and review state. */
export interface ClaimSection {
	name: string;
	path: DataPagePath;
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

/** An mdz string as the words a reader sees: a link by its text, code without its ticks. */
const plain = (mdz: string): string =>
	mdz.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replaceAll('`', '');

/** The first sentence of a paragraph, as plain words, to name the paragraph by. */
const first_sentence = (mdz: string): string => {
	const text = plain(mdz);
	const end = text.search(/\.(\s|$)/);
	return end === -1 ? text : text.slice(0, end + 1);
};

/** One record with the name a reader would give it, and its own place when it has one. */
interface ClaimItem extends Partial<ClaimPlace> {
	record: unknown;
	label: string;
}

const kind = (label: string, place: ClaimPlace, items: ReadonlyArray<ClaimItem>): ClaimKind => {
	const counts = claim_counts_empty();
	const unheld: Array<ClaimUnheld> = [];
	for (const item of items) {
		const hold = claim_hold_of(item.record);
		counts[hold]++;
		if (hold === 'none') {
			unheld.push({
				label: item.label,
				path: item.path ?? place.path,
				anchor: item.path === undefined ? (item.anchor ?? place.anchor) : item.anchor
			});
		}
	}
	return { label, ...place, counts, total: items.length, unheld };
};

const section = (
	meta: Omit<ClaimSection, 'kinds' | 'counts' | 'total'>,
	kinds: Array<ClaimKind>
): ClaimSection => {
	const listed = kinds.filter((k) => k.total > 0);
	const counts = claim_counts_empty();
	for (const k of listed) for (const hold of claim_holds) counts[hold] += k.counts[hold];
	return { ...meta, kinds: listed, counts, total: listed.reduce((sum, k) => sum + k.total, 0) };
};

const whole_page = (done: boolean): ClaimSection['reviewed'] => ({
	done: done ? 1 : 0,
	of: 1,
	unit: 'page'
});

const coherence_holds = coherence.failures.flatMap((failure) =>
	coherence.failure_holds(failure).map(({ rung, hold }) => ({
		record: hold,
		label: `${failure.name}, ${coherence.rungs[rung].label}: ${hold.label}`,
		path: coherence_family_paths[failure.family],
		anchor: coherence.hold_id(failure, rung),
		reached: hold.status !== 'unreachable'
	}))
);

const values_place = (anchor?: string): ClaimPlace => ({ path: '/values', anchor });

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
			kind(
				'Paragraphs of the opening',
				{ path: coherence_index_path, anchor: 'opening' },
				coherence.intro.map((record) => ({ record, label: first_sentence(record) }))
			),
			kind(
				'Holds',
				{ path: coherence_index_path, anchor: 'grid' },
				coherence_holds.filter((hold) => hold.reached)
			),
			kind(
				'Rungs out of reach',
				{ path: coherence_gaps_page.path },
				coherence_holds.filter((hold) => !hold.reached)
			),
			kind(
				coherence_inventory_pages.moved.title,
				{ path: coherence_inventory_pages.moved.path },
				coherence.moved_rules.map((record) => ({
					record,
					label: record.was,
					anchor: coherence.moved_rule_id(record)
				}))
			),
			kind(
				coherence_inventory_pages.oracles.title,
				{ path: coherence_inventory_pages.oracles.path },
				coherence.oracle_comparisons.map((record) => ({
					record,
					label: `${record.project} against ${record.against}`,
					anchor: coherence.oracle_comparison_id(record)
				}))
			),
			kind(
				coherence_inventory_pages.actions.title,
				{ path: coherence_inventory_pages.actions.path },
				coherence.kept_actions.map((record) => ({
					record,
					label: record.action,
					anchor: coherence.kept_action_id(record)
				}))
			),
			kind(
				coherence_inventory_pages.gates.title,
				{ path: coherence_inventory_pages.gates.path },
				coherence.gates.map((record) => ({
					record,
					label: record.gate,
					anchor: coherence.gate_id(record)
				}))
			),
			kind(
				'CI gaps',
				{ path: coherence_inventory_pages.gates.path, anchor: 'gaps' },
				coherence.gate_gaps.map((record) => ({ record, label: plain(record) }))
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
			kind('The purpose, the method and efficiency', values_place(), [
				{ record: values.headword, label: 'The purpose the values serve' },
				{ record: values.method, label: 'How a claim is made' },
				{ record: values.efficiency, label: 'What efficiency means', anchor: 'performance' }
			]),
			kind(
				'What each value means and asks',
				values_place('values'),
				values.values.map((value) => ({
					record: [value.means, value.question],
					label: value.name,
					anchor: value.id
				}))
			),
			kind(
				'Decisions that pass a value',
				values_place('values'),
				values.values.flatMap((value) =>
					value.passes.map((record) => ({ record, label: plain(record), anchor: value.id }))
				)
			),
			kind(
				'Where the stack falls short',
				values_place('values'),
				values.values.flatMap((value) =>
					value.shortfalls.map((record) => ({
						record,
						label: plain(record.text),
						anchor: value.id
					}))
				)
			),
			kind(
				'Stated orders',
				values_place('orders'),
				values.stated_orders.map((record) => ({
					record,
					label: `The order ${record.project} states`
				}))
			),
			kind(
				'Performance by context',
				values_place('contexts'),
				values.contexts.map((record) => ({ record, label: record.name }))
			),
			kind(
				'Decisions',
				values_place('decisions'),
				values.decisions.map((record) => ({
					record,
					label: `${record.project}: ${values.terms[record.won].label} over ${values.terms[record.lost].label}`
				}))
			)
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
				verify.checks.map((check) => ({
					record: check.shows,
					label: check.name,
					anchor: check.id
				}))
			),
			kind(
				'Where a check is built',
				{ path: '/verify' },
				verify.checks.flatMap((check) =>
					check.built.map((record) => ({ record, label: plain(record.text), anchor: check.id }))
				)
			),
			kind(
				'What a check leaves out',
				{ path: '/verify' },
				verify.checks.flatMap((check) =>
					check.limits.map((record) => ({ record, label: plain(record.text), anchor: check.id }))
				)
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
		[
			kind(
				'Definitions',
				{ path: '/glossary' },
				glossary.glossary_terms.map((record) => ({
					record,
					label: record.term,
					anchor: record.id
				}))
			)
		]
	)
];

/** Every data page's records together, counted by what holds each. */
export interface ClaimTotals {
	counts: Record<ClaimHold, number>;
	total: number;
	/** Review of the page that keeps a flag per row: the failure rows of the coherence grid. */
	reviewed: { done: number; of: number; unit: string };
	/** Review of the pages that keep one flag each: how many of them the maintainer has reviewed. */
	pages_reviewed: { done: number; of: number };
}

/** The counts of every section, summed. */
export const claim_totals = (
	sections: ReadonlyArray<ClaimSection> = claim_sections
): ClaimTotals => {
	const counts = claim_counts_empty();
	for (const s of sections) for (const hold of claim_holds) counts[hold] += s.counts[hold];
	const rows = sections.find((s) => s.reviewed.of > 1) ?? sections[0]!;
	const whole_pages = sections.filter((s) => s !== rows);
	return {
		counts,
		total: sections.reduce((sum, s) => sum + s.total, 0),
		reviewed: rows.reviewed,
		pages_reviewed: {
			done: whole_pages.filter((s) => s.reviewed.done === s.reviewed.of).length,
			of: whole_pages.length
		}
	};
};
