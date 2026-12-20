/**
 * A project seen through the site's data: every record of the `/coherence`,
 * `/values` and `/verify` data that names the project or links it. Computed,
 * so a project's page makes no claim the data pages do not. The glossary is
 * not read.
 *
 * A record is searched whole, every string in it, so no field can be left
 * out. A record that speaks of a class of repos ("the TypeScript repos")
 * names no project and is in no lens. A record's probes are the exception:
 * their strings are commands and paths, where a project's name is only a
 * word in a command, so a probe counts by the repo it is of and nothing else.
 *
 * @module
 */

import { escape_regexp } from '@fuzdev/fuz_util/regexp.ts';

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
import type { ClaimLine, Probe } from '#routes/probe.ts';
import { STACK_OWNER, type StackProject } from '#routes/stack_projects.ts';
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

// the url of an mdz link, which is searched for a repo and never for a name
const LINK_URL = /\]\(([^)\s]*)\)/g;

// a name stands alone: not inside a longer name, a host, a path or a file name
const NAME_BEFORE = '(?<![\\w.\\-/@])';
const NAME_AFTER = '(?![\\w\\-]|\\.[a-z])';

interface ProjectMatcher {
	name: RegExp;
	repos: Array<RegExp>;
	routes: ReadonlyArray<string>;
}

const matchers: Map<StackProject, ProjectMatcher> = new Map();

const to_matcher = (project: StackProject): ProjectMatcher => {
	let matcher = matchers.get(project);
	if (!matcher) {
		const name = escape_regexp(project.name);
		matcher = {
			// the bare name, or the name as a package under the stack's npm scope
			name: new RegExp(`(?:${NAME_BEFORE}|@${STACK_OWNER}/)${name}${NAME_AFTER}`),
			repos: project.repos.map(
				(repo) => new RegExp(`github\\.com/${STACK_OWNER}/${escape_regexp(repo)}${NAME_AFTER}`)
			),
			routes: project.routes ?? []
		};
		matchers.set(project, matcher);
	}
	return matcher;
};

/**
 * Whether a text names a project or links it.
 *
 * A name counts as a whole lowercase word, so `fuz` is not found in `fuz_schema`,
 * `fuz-stack`, `fuz.dev` or `Fuz`, and never inside a link's url, where only a repo
 * of the project or a route of this site that renders it counts. A project whose
 * name is an ordinary word (`corpora`) is found wherever the word is written.
 */
export const text_mentions_project = (text: string, project: StackProject): boolean => {
	const matcher = to_matcher(project);
	const urls = Array.from(text.matchAll(LINK_URL), (m) => m[1]!);
	if (matcher.name.test(text.replace(LINK_URL, ']()'))) return true;
	return urls.some(
		(url) =>
			matcher.repos.some((repo) => repo.test(url)) ||
			matcher.routes.some((route) => url === route || url.startsWith(`${route}/`))
	);
};

/** The key a record keeps its probes under, at any depth. */
const PROBES_KEY = 'probes';

/** Every string in a record, however deep, leaving out its probes. */
export const record_strings = (record: unknown, strings: Array<string> = []): Array<string> => {
	if (typeof record === 'string') {
		strings.push(record);
	} else if (Array.isArray(record)) {
		for (const item of record) record_strings(item, strings);
	} else if (typeof record === 'object' && record !== null) {
		for (const [key, value] of Object.entries(record)) {
			if (key !== PROBES_KEY) record_strings(value, strings);
		}
	}
	return strings;
};

/** The repo of every probe in a record, however deep. */
export const record_probe_repos = (record: unknown, repos: Array<string> = []): Array<string> => {
	if (Array.isArray(record)) {
		for (const item of record) record_probe_repos(item, repos);
	} else if (typeof record === 'object' && record !== null) {
		for (const [key, value] of Object.entries(record)) {
			if (key === PROBES_KEY && Array.isArray(value)) {
				for (const probe of value as Array<Probe>) repos.push(probe.repo);
			} else {
				record_probe_repos(value, repos);
			}
		}
	}
	return repos;
};

/** Whether any string in a record names a project or links it, or a probe in it is of one of its repos. */
export const record_mentions_project = (record: unknown, project: StackProject): boolean =>
	record_strings(record).some((text) => text_mentions_project(text, project)) ||
	record_probe_repos(record).some((repo) => project.repos.includes(repo));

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
	verify: 'What a reader can verify'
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
