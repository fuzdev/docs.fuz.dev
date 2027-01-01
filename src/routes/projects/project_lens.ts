/**
 * A project seen through the site's data: every record of the `/coherence`,
 * `/values` and `/verify` data that names the project or links it. Computed,
 * so a project's page makes no claim the data pages do not. The glossary is
 * not read.
 *
 * A record is searched whole, every string in it, so no field can be left
 * out, and a probe counts by the repo it is of (`project_mention.ts`). A
 * record that speaks of a class of repos ("the TypeScript repos") names no
 * project and is in no lens.
 *
 * @module
 */

import {
	failure_holds,
	failures,
	intro,
	gate_gaps,
	gates,
	kept_actions,
	moved_rules,
	oracle_comparisons,
	type Failure,
	type Gate,
	type Hold,
	type KeptAction,
	type MovedRule,
	type OracleComparison,
	type RungId
} from '#routes/coherence/coherence.ts';
import type { ClaimLine } from '#routes/probe.ts';
import type { StackProject } from '#routes/stack_projects.ts';
import {
	contexts,
	decisions,
	efficiency,
	method,
	stated_orders,
	values,
	type Context,
	type Decision,
	type StatedOrder,
	type Value
} from '#routes/values/values.ts';
import { checks, type VerificationCheck } from '#routes/verify/verify.ts';

import { record_mentions_project } from './project_mention.ts';

/** The values page's passages that cite evidence: how a claim is made, what efficiency means. */
export type ValuesPassageId = 'method' | 'efficiency';

/** What the site's data says of one project. */
export interface ProjectLens {
	project: StackProject;
	/** The paragraphs of the coherence section's opening that name it, as mdz. */
	intro: Array<string>;
	/** The failures whose own name or summary names it, in grid order. */
	failures: Array<Failure>;
	/** The holds that name it, in grid order. */
	holds: Array<{ failure: Failure; rung: RungId; hold: Hold }>;
	comparisons: Array<OracleComparison>;
	gates: Array<Gate>;
	/** mdz, as the gates page lists them. */
	gate_gaps: Array<string>;
	kept_actions: Array<KeptAction>;
	moved_rules: Array<MovedRule>;
	/** The orders of priority that name it, which is its own when it states one. */
	stated_orders: Array<StatedOrder>;
	decisions: Array<Decision>;
	/** A decision that passes a value's question and names the project, as mdz, with the value. */
	passes: Array<{ value: Value; pass: string }>;
	/** A line of where the stack falls short of a value that names the project, with the value. */
	shortfalls: Array<{ value: Value; shortfall: ClaimLine }>;
	contexts: Array<Context>;
	/** Evidence of the values page's two passages that names it, as mdz, with its passage. */
	passage_evidence: Array<{ passage: ValuesPassageId; evidence: string }>;
	/** What a check of the verify page says of it: a line of where the check is built, or a limit of it. */
	verifications: Array<{ check: VerificationCheck; entry: ClaimLine; limit: boolean }>;
}

/** Everything the data pages say of a project. */
export const project_lens = (project: StackProject): ProjectLens => {
	const names = (record: unknown): boolean => record_mentions_project(record, project);
	return {
		project,
		intro: intro.filter(names),
		failures: failures.filter((f) => names([f.name, f.summary])),
		holds: failures.flatMap((failure) =>
			failure_holds(failure)
				.filter(({ hold }) => names(hold))
				.map(({ rung, hold }) => ({ failure, rung, hold }))
		),
		comparisons: oracle_comparisons.filter(names),
		gates: gates.filter(names),
		gate_gaps: gate_gaps.filter(names),
		kept_actions: kept_actions.filter(names),
		moved_rules: moved_rules.filter(names),
		stated_orders: stated_orders.filter(names),
		decisions: decisions.filter(names),
		passes: values.flatMap((value) => value.passes.filter(names).map((pass) => ({ value, pass }))),
		shortfalls: values.flatMap((value) =>
			value.shortfalls.filter(names).map((shortfall) => ({ value, shortfall }))
		),
		contexts: contexts.filter(names),
		passage_evidence: [
			...method.evidence.map((evidence) => ({ passage: 'method' as const, evidence })),
			...efficiency.evidence.map((evidence) => ({ passage: 'efficiency' as const, evidence }))
		].filter(({ evidence }) => names(evidence)),
		verifications: checks.flatMap((check) => [
			...check.built.filter(names).map((entry) => ({ check, entry, limit: false })),
			...check.limits.filter(names).map((entry) => ({ check, entry, limit: true }))
		])
	};
};

/** A section of a project's page that the lens fills, by its anchor. */
export type LensSectionId =
	'opening' | 'holds' | 'oracles' | 'gates' | 'actions' | 'moved' | 'values' | 'verify';

/** A kind of record a lens holds, by its key. */
export type LensRecordKey = Exclude<keyof ProjectLens, 'project'>;

/** Where a project's page lists one kind of record, and the noun a count of them takes. */
export interface LensRecordKind {
	section: LensSectionId;
	one: string;
	many: string;
}

/**
 * Every kind of record a lens holds: the section of a project's page that lists it, and
 * what a count of it is called. Kinds that share a noun are counted together. The type
 * wants an entry for every kind, so one the lens gains is in its size, a page's sections
 * and the counts from the start.
 */
export const lens_record_kinds: Record<LensRecordKey, LensRecordKind> = {
	intro: { section: 'opening', one: 'opening paragraph', many: 'opening paragraphs' },
	failures: { section: 'holds', one: 'failure', many: 'failures' },
	holds: { section: 'holds', one: 'hold', many: 'holds' },
	comparisons: { section: 'oracles', one: 'comparison', many: 'comparisons' },
	gates: { section: 'gates', one: 'gate entry', many: 'gate entries' },
	gate_gaps: { section: 'gates', one: 'gate entry', many: 'gate entries' },
	kept_actions: { section: 'actions', one: 'kept action', many: 'kept actions' },
	moved_rules: { section: 'moved', one: 'moved rule', many: 'moved rules' },
	stated_orders: { section: 'values', one: 'values record', many: 'values records' },
	decisions: { section: 'values', one: 'values record', many: 'values records' },
	passes: { section: 'values', one: 'values record', many: 'values records' },
	shortfalls: { section: 'values', one: 'values record', many: 'values records' },
	contexts: { section: 'values', one: 'values record', many: 'values records' },
	passage_evidence: { section: 'values', one: 'values record', many: 'values records' },
	verifications: { section: 'verify', one: 'verify line', many: 'verify lines' }
};

/** The kinds of record a lens holds, in page order. */
export const lens_record_keys = Object.keys(lens_record_kinds) as Array<LensRecordKey>;

/** The title of each section the lens fills, by its anchor, in page order. */
const LENS_SECTION_TITLES: Record<LensSectionId, string> = {
	opening: 'In the opening of the coherence section',
	holds: 'Holds that name it',
	oracles: 'Comparisons that name it',
	gates: 'Gates',
	actions: 'Actions kept with a person',
	moved: 'Rules that moved down',
	values: 'Values',
	verify: 'Verifying what the stack publishes'
};

/** How many records a lens holds, which is zero for a project the data never names. */
export const project_lens_size = (lens: ProjectLens): number =>
	lens_record_keys.reduce((size, key) => size + lens[key].length, 0);

/** A project page's sections that have something in them, each title by its anchor, in page order. */
export const project_lens_sections = (lens: ProjectLens): Record<string, string> => {
	const filled = new Set(
		lens_record_keys
			.filter((key) => lens[key].length > 0)
			.map((key) => lens_record_kinds[key].section)
	);
	const sections: Record<string, string> = {};
	for (const [id, title] of Object.entries(LENS_SECTION_TITLES)) {
		if (filled.has(id as LensSectionId)) sections[id] = title;
	}
	return sections;
};
