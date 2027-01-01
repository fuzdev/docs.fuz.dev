/**
 * The data behind the `/glossary` page: the words this site and the stack
 * use in a sense of their own, each with one definition.
 *
 * A definition is a claim about how a word is used. Each one either cites
 * the public place the stack defines or most clearly uses the word, or is
 * marked as this site's own usage. Where the sources use a word in more than
 * one sense, the entry says which sense it defines and names the others,
 * since pretending a word has one meaning helps no reader.
 * `src/routes/evidence_check.task.ts` resolves the sources.
 *
 * @module
 */

import type { EvidenceEntry } from '#routes/evidence.ts';

/** The headings the terms are listed under. */
export type GlossaryGroupId = 'rungs' | 'checks' | 'comparisons' | 'agents' | 'planning';

export interface GlossaryTerm {
	/** Also the term's anchor on the page. */
	id: string;
	term: string;
	group: GlossaryGroupId;
	/** What the word means here, as one or two sentences of plain text. */
	definition: string;
	/** Other senses the sources use the word in, or other words they use for this sense, as plain text. */
	also?: string;
	/** mdz with one link, to where the word is defined or most clearly used. Absent for this site's own usage. */
	source?: string;
}

/** The day these definitions were last checked against their sources, as an ISO date. */
export const claims_checked = '2026-12-20';

/** Whether the maintainer has checked the definitions. */
export const reviewed: boolean = false;

/** The model that wrote this file and the page that renders it. */
export const written_by = 'Claude Fable 5.2';

/** The page's opening, shown as plain text. */
export const intro =
	'The words this site and the stack use in a sense of their own. Each has one definition and, where the stack defines the word or uses it clearly, a link to the place. Where the sources use a word in more than one sense, the entry names the others.';

/** In the order the page shows them. */
export const glossary_groups: Record<GlossaryGroupId, string> = {
	rungs: 'The ladder',
	checks: 'Checks',
	comparisons: 'Twins and comparisons',
	agents: 'Working with agents',
	planning: 'Planning'
};

export const glossary_group_ids = Object.keys(glossary_groups) as Array<GlossaryGroupId>;

// literal, so a link to a term is checked against the ids that exist
const term_list = [
	{
		id: 'coherence',
		term: 'coherence',
		group: 'rungs',
		definition:
			'Software that still reads as one design: one way to do each thing, one name for each concept, documents that are still true, and checks that mean what they say.',
		source: "This site's [coherence](/coherence) pages"
	},
	{
		id: 'failure',
		term: 'failure',
		group: 'rungs',
		definition: 'One way agent-written work goes wrong. A row of the coherence grid.',
		source: "This site's [coherence](/coherence) pages"
	},
	{
		id: 'hold',
		term: 'hold',
		group: 'rungs',
		definition: 'Whatever stops a failure or catches it. A cell of the coherence grid.',
		also: 'As a verb the pages say a check holds one thing to another: it fails when the two differ. The repos tool holds a push or a sync it will not run yet, which is a different sense.',
		source: "This site's [coherence](/coherence) pages"
	},
	{
		id: 'ladder',
		term: 'ladder',
		group: 'rungs',
		definition:
			"The levels a hold can sit on, from a person's judgment down to the shape of the system, each depending less on anyone remembering than the one before.",
		also: "The fuz-stack skill has ladders of its own, for styling and for dependency injection, and the grimoire skill calls a quest's ordered steps a ladder. None is this one.",
		source: "This site's [coherence](/coherence) pages"
	},
	{
		id: 'rung',
		term: 'rung',
		group: 'rungs',
		definition:
			'One level of the ladder. From the top: a person decides each time, a session carries out a procedure, a written rule is loaded, a tool gives a verdict, and the shape of the system rules the failure out.',
		also: "The grimoire skill calls an entry of a quest's ladder a rung, which is a different sense.",
		source: "This site's [coherence](/coherence) pages"
	},
	{
		id: 'coverage',
		term: 'coverage',
		group: 'rungs',
		definition:
			'How much of the stack has a hold: throughout, or in places. It says nothing of how strong the hold is, which is its rung.',
		also: 'Test coverage and conformance coverage are the usual senses, and the pages use those too.',
		source: "This site's [coherence](/coherence) pages"
	},
	{
		id: 'gate',
		term: 'gate',
		group: 'checks',
		definition: 'A check that gives a pass-or-fail verdict on a change.',
		also: "On the values page a gate is a kind of value: a floor that has to hold before anything else is weighed. The skills also use the word for a check on a request at runtime, and tsv's fixture workflow for a person's approval before code is written.",
		source: "This site's table of [gates](/coherence/gates)"
	},
	{
		id: 'probe',
		term: 'probe',
		group: 'checks',
		definition:
			'What a file must show for a claim on this site to still stand: a string that a check script or CI step of a repo must have or must not have, or a named file that must exist and, where the probe gives a string, have it. A probe that passes says the text is still there, not that what the text describes is sound.',
		source: "This site's table of [gates](/coherence/gates)"
	},
	{
		id: 'local-gate',
		term: 'local gate',
		group: 'checks',
		definition:
			'The command, or list of commands, that a session runs in a repo before work counts as done, with the exit code as the pass condition. Often just "the gate".',
		source: 'The fuz-stack skill on [the gate](/skills/fuz-stack#the-gate)'
	},
	{
		id: 'release-audit',
		term: 'release audit',
		group: 'checks',
		definition:
			'A check that walks the dependency graph of every shipped binary and refuses a forbidden crate, a test-only feature, a broken layering rule, or a lint table that has drifted.',
		also: 'The skill names it by its command, check-release.',
		source:
			'The spine reference on [check-release](/skills/fuz-stack/references/rust-spine#check-release)'
	},
	{
		id: 'drift',
		term: 'drift',
		group: 'checks',
		definition:
			'Two things that are meant to match no longer matching: a generated file and its source, a column list and the live schema, two twins, a doc comment and the code.',
		also: 'The coherence pages also say that a design drifts, meaning it stops reading as one design.'
	},
	{
		id: 'fixture',
		term: 'fixture',
		group: 'checks',
		definition:
			'A test case kept as files: an input, and an expected output that a task generates and nobody edits by hand.',
		also: 'The twin reference also calls a JSON table of cases that both implementations read a shared fixture.',
		source:
			'The testing reference on [fixture tests](/skills/fuz-stack/references/testing-patterns#fixture-tests)'
	},
	{
		id: 'pinned-count',
		term: 'pinned count',
		group: 'checks',
		definition:
			'A committed number of cases a check is expected to grade or pass, so that the check fails when the number moves.',
		source:
			"tsv's [pinned gate counts](https://github.com/fuzdev/tsv/blob/main/docs/gate_counts.md#pinned-gate-counts)"
	},
	{
		id: 'ledger',
		term: 'ledger',
		group: 'checks',
		definition:
			'A committed list of known, accepted differences from an oracle, each recorded with a tracking id or a reason. A difference that is not on it fails, and so does an entry that no longer matches anything.',
		also: 'The sources also say catalog, recorded difference and declared difference for the same idea, and tsv has a ledger of comments that is something else.',
		source:
			'The twin reference on [enforcement](/skills/fuz-stack/references/twin-impl#enforcement)'
	},
	{
		id: 'mutant',
		term: 'mutant',
		group: 'checks',
		definition:
			'A small break made to the code on purpose, to check that some test fails because of it.',
		also: 'gro\'s escape suite and fuz_app\'s cell suites call it a fault. The coherence grid uses fault in another sense, in the row "A fault is absorbed and the program runs on": a misconfiguration or another error at runtime.',
		source:
			"fuz_schema's [mutants](https://github.com/fuzdev/fuz_schema/blob/main/docs/testing.md#mutants)"
	},
	{
		id: 'control-case',
		term: 'control case',
		group: 'checks',
		definition:
			'A case a check is known to fail on, run to show that the check can fail: the behavior is broken on purpose, and the named test must fail for the expected reason. It shows that the check catches the break that was tried, not everything the check claims.',
		source:
			"The grimoire skill's arc method on [control cases](/skills/grimoire/references/arc-method#control-cases)"
	},
	{
		id: 'oracle',
		term: 'oracle',
		group: 'comparisons',
		definition:
			"What a project's output is compared against and expected to agree with: an independent implementation, an outside suite, a twin, another build, a property the output must satisfy, or an earlier version.",
		source: "This site's table of [oracles in use](/coherence/oracles)"
	},
	{
		id: 'twin',
		term: 'twin',
		group: 'comparisons',
		definition:
			'One of two separately written implementations of the same thing, held to the same observable behavior by shared tests. Most often a TypeScript one and a Rust one.',
		source: 'The [twin reference](/skills/fuz-stack/references/twin-impl)'
	},
	{
		id: 'reference-implementation',
		term: 'reference implementation',
		group: 'comparisons',
		definition:
			'An independent implementation outside the project that already has the right behavior, as Prettier is for the tsv formatter and Postgres is for pglet.',
		also: "The twin reference also calls the TypeScript server of a pair the reference server, though it is inside the project. A skill's reference docs are a different sense of the word."
	},
	{
		id: 'differential',
		term: 'differential',
		group: 'comparisons',
		definition:
			'A test that puts the same case to two implementations, normalizes the answers, and fails on a difference that is not declared.',
		source:
			'The twin reference on [enforcement](/skills/fuz-stack/references/twin-impl#enforcement)'
	},
	{
		id: 'cross-backend-suite',
		term: 'cross-backend suite',
		group: 'comparisons',
		definition:
			'A test suite whose same test bodies run against each backend of a server over real HTTP, WebSocket and SSE.',
		source:
			"fuz_app's [cross-backend tests](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend)"
	},
	{
		id: 'corpus',
		term: 'corpus',
		group: 'comparisons',
		definition:
			'A body of real-world source files that a language tool is run across. The corpora repo vendors them, one collection per upstream project, each pinned at a commit.',
		also: "tsv also calls the TypeScript compiler's own test files a corpus.",
		source: 'The [corpora README](https://github.com/fuzdev/corpora/blob/main/README.md)'
	},
	{
		id: 'spine',
		term: 'spine',
		group: 'comparisons',
		definition:
			'The shared backend layers an app server is built on: database, auth, HTTP, realtime and actions. They exist as fuz_app in TypeScript and as the spine crates of the fuz repo in Rust.',
		also: 'Some of the Rust docs mean only the Rust crates by it.',
		source: 'The [twin reference](/skills/fuz-stack/references/twin-impl)'
	},
	{
		id: 'session',
		term: 'session',
		group: 'agents',
		definition:
			'One run of a coding agent, which starts with no memory of earlier runs beyond the files it loads.',
		also: 'Session is also the name of a rung, and in the backend docs a login session.',
		source: 'The [grimoire skill](/skills/grimoire), on stateless agent sessions'
	},
	{
		id: 'agent-harness',
		term: 'agent harness',
		group: 'agents',
		definition:
			'The program that runs a coding agent, carries out its tool calls and applies its permission settings.',
		also: 'A test or measurement harness is a different thing: the code that runs a comparison.'
	},
	{
		id: 'skill',
		term: 'skill',
		group: 'agents',
		definition:
			'A folder of instructions in the Agent Skills format, a main file and optional reference docs, that an agent loads for a kind of task.',
		source: "This site's [skills](/skills)"
	},
	{
		id: 'maintainer',
		term: 'maintainer',
		group: 'agents',
		definition:
			"The person who sets a project's scope and design, and to whom versions, publishing, deploys and new dependencies are reserved.",
		also: 'The grimoire skill says operator for this person, and the coherence grid names one hold "One owner per project". In zap an operator is whoever runs it, a person or an agent.',
		source: "The fuz-stack skill's [shared rules](/skills/fuz-stack#shared-rules)"
	},
	{
		id: 'kept-action',
		term: 'kept action',
		group: 'agents',
		definition:
			'An action the coherence pages list as kept with a person, such as publishing, deploying or changing a version, with whatever stops an agent from taking it.',
		source: "This site's table of [actions kept with a person](/coherence/actions)"
	},
	{
		id: 'deny-rule',
		term: 'deny rule',
		group: 'agents',
		definition:
			"A permission rule in the agent harness's settings that refuses a command whose text starts with a given prefix.",
		source:
			"The repos tool's docs on [what agents push through](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#agents-push-through-repos-push)"
	},
	{
		id: 'dry-run',
		term: 'dry run and wetrun',
		group: 'agents',
		definition:
			"A dry run shows what a command would change and changes nothing, and wetrun is the flag that makes the command act. zap, and a new hard-to-undo command in the stack's Rust tools, are dry runs by default; not every release or deploy command in the stack is.",
		source:
			"zap's [concepts](https://github.com/fuzdev/zap/blob/main/docs/concepts.md#dry-run-and-wetrun)"
	},
	{
		id: 'planning-layer',
		term: 'planning layer',
		group: 'planning',
		definition:
			'Where plans and notes that span sessions are kept, outside the code repos. The grimoire skill describes one form of it, a separate repo of Markdown.',
		source: "The fuz-stack skill's [shared rules](/skills/fuz-stack#shared-rules)"
	},
	{
		id: 'membrane',
		term: 'membrane',
		group: 'planning',
		definition:
			'The one-way rule that a planning layer may read every repo while nothing public refers to its contents or its existence.',
		source: "The grimoire skill's [key concepts](/skills/grimoire#key-concepts)"
	},
	{
		id: 'lore',
		term: 'lore',
		group: 'planning',
		definition:
			"A planning layer's notes on one subject, usually a repo: its role among the others, decisions and their reasons, and what is next. It holds what the repo does not say, and restates the repo only as a distilled summary its own reasoning needs.",
		source: 'The grimoire skill on [lore](/skills/grimoire#lore-loresubject)'
	},
	{
		id: 'quest',
		term: 'quest',
		group: 'planning',
		definition:
			"A goal worth carrying across sessions, in one repo or many, kept as one file with its status and resume state, and deleted when the goal is met. A repo's standing list of work items is not a quest and stays in that repo's lore.",
		source: 'The grimoire skill on [quests](/skills/grimoire#quests-quests)'
	},
	{
		id: 'scry',
		term: 'scry',
		group: 'planning',
		definition:
			"A check, run as code with no model in it, that can block when it fails: of a planning layer's claims against the repos, or of a policy across repos.",
		also: 'The skill names the practice scrying.',
		source: "The grimoire skill's [supporting layers](/skills/grimoire#supporting-layers)"
	},
	{
		id: 'survey',
		term: 'survey',
		group: 'planning',
		definition:
			'A read-only observation across repos, run as code with no model in it and written out as findings to triage. It never blocks, and each run replaces the last.',
		also: 'The skill names the practice surveying.',
		source: "The grimoire skill's [supporting layers](/skills/grimoire#supporting-layers)"
	},
	{
		id: 'arc',
		term: 'arc',
		group: 'planning',
		definition:
			"A quest's open job: a long-running implementation effort across many sessions, kept to one checkout with at most one live session, and written as a field on the quest while it is open.",
		source: 'The grimoire skill on [arcs](/skills/grimoire#arcs)'
	},
	{
		id: 'writer-and-reviewer-loop',
		term: 'writer and reviewer loop',
		group: 'planning',
		definition:
			"An arc's method: a writer implements a piece of work and a read-only reviewer reports findings, in turns. The piece closes on a review round with no real finding in its scope, or on one whose findings are each declined and logged, as tracked work or with what refuted them, or closed by an exact fix that changes no behavior.",
		also: 'The skill calls it the review loop, and the piece of work a slice.',
		source:
			"The grimoire skill's arc method on [the review loop](/skills/grimoire/references/arc-method#the-review-loop)"
	}
] as const satisfies ReadonlyArray<GlossaryTerm>;

/** A term's id, which a page that links a word to its definition is typed with. */
export type GlossaryTermId = (typeof term_list)[number]['id'];

/** Grouped, and within a group in the order the page shows them. */
export const glossary_terms: ReadonlyArray<GlossaryTerm> = term_list;

/** One term by its id. */
export const glossary_term = (id: GlossaryTermId): GlossaryTerm =>
	glossary_terms.find((t) => t.id === id)!;

/** A group's terms, in page order. */
export const glossary_group_terms = (group: GlossaryGroupId): Array<GlossaryTerm> =>
	glossary_terms.filter((t) => t.group === group);

/** Every source in this data, with its term, in page order. */
export const glossary_entries = (): Array<EvidenceEntry> =>
	glossary_terms.flatMap((t) =>
		t.source === undefined
			? []
			: [
					{
						record: `glossary: ${t.term}`,
						content: t.source,
						label: `Glossary: ${t.term}`,
						path: '/glossary',
						anchor: t.id
					}
				]
	);
