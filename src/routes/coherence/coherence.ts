/**
 * The data behind the `/coherence` section: the ways agent-written work goes wrong,
 * what holds each failure at each rung of the ladder, and the inventories some holds
 * point at (rules that moved down the ladder, oracle comparisons, actions kept with a
 * person, gates).
 *
 * The section's pages render these records as they are, prose included, so a claim is
 * corrected here and nowhere else. Every sentence is a claim about the stack that a
 * reader can check: keep each one true of the repos as they stand, and give each hold
 * a public artifact as evidence, linked to the section that shows it.
 * `src/routes/evidence_check.task.ts` resolves the links against this repo and its
 * sibling checkouts, and holds the repos they name to the Fuz stack page's.
 *
 * @module
 */

import { slugify } from '@fuzdev/fuz_util/path.ts';

import type { EvidenceEntry } from '#routes/evidence.ts';
import type { PlacedProbeEntry, Probe } from '#routes/probe.ts';
import { text_mentions_project } from '#routes/projects/project_mention.ts';
import type { RepoClassId } from '#routes/projects/repo_classes.ts';
import { stack_projects, type StackProject } from '#routes/stack_projects.ts';

import {
	coherence_family_paths,
	coherence_index_path,
	coherence_inventory_pages
} from './coherence_pages.ts';

/** What does the work of holding a failure, from a person's judgment to the system's shape. */
export type RungId = 'person' | 'session' | 'written' | 'tool' | 'shape';

/**
 * How much of the stack has a hold. The rung is how strong the hold is, so this
 * grades coverage only: a rule every session loads is `throughout` and still a rule.
 */
export type CoverageId = 'throughout' | 'in_places';

/** A hold's coverage, or that its rung cannot hold the failure at all. */
export type HoldStatusId = CoverageId | 'unreachable';

/** When a check runs, soonest first: how long a break can sit before the check reports it. */
export type RunWhenId = 'every_change' | 'ci' | 'scheduled' | 'release' | 'on_demand';

/** What a project compares itself against. */
export type OracleKindId = 'reference' | 'suite' | 'twin' | 'build' | 'law' | 'previous';

/** What stops an agent from taking an action that is kept with a person. */
export type MechanismId = 'tool' | 'deny' | 'default' | 'rule';

/** A group of failures that go wrong the same way. Each has a page of its failures' holds. */
export type FamilyId = 'design' | 'checks' | 'claims' | 'sessions';

/** The inventories a hold can point at. Each is a table with a page of its own. */
export type InventoryId = 'moved' | 'oracles' | 'actions' | 'gates';

export interface Rung {
	label: string;
	/** How this rung holds a failure, as one short sentence. */
	how: string;
}

export interface Family {
	label: string;
	/** What its failures have in common, as one sentence. */
	summary: string;
}

/** An entry in one of the section's legends. */
export interface LegendEntry {
	label: string;
	meaning: string;
}

/**
 * More that the stack intends at a hold and has not built. It is a claim about intent,
 * so it stands only on a public place that states the intent.
 */
export interface Wanted {
	/** What is intended and not built, as one sentence. */
	what: string;
	/** mdz with one link, to where a project's own docs state the intent. */
	source: string;
}

/** What one rung does about one failure. */
export interface ReachedHold {
	status: CoverageId;
	/** A few words, for the grid cell. */
	label: string;
	/** What is done. What is not done goes in `gap`. */
	does: string;
	/**
	 * What the hold leaves uncovered: the projects without it, or the part of the
	 * failure it does not reach. An `in_places` hold has one and a `throughout` hold
	 * has none, so the mark and the text cannot disagree.
	 */
	gap?: string;
	/** How the hold goes wrong where it is in place. */
	fails?: string;
	/** Only a cost that says something about this stack. */
	cost?: string;
	/** What the stack intends here and has not built, with where a project's docs say so. */
	wanted?: Wanted;
	/**
	 * mdz, each entry linking one public artifact that shows the hold.
	 * A link to this site is a root-relative path.
	 */
	evidence: Array<string>;
	/** The tables that list this hold's instances, in page order. */
	inventories?: Array<InventoryId>;
}

/** A rung that cannot hold a failure, which claims nothing but the reason. */
export interface UnreachableHold {
	status: 'unreachable';
	/** A few words, for the grid cell. */
	label: string;
	/** Why nothing at this rung can hold the failure. */
	why: string;
}

export type Hold = ReachedHold | UnreachableHold;

/** One way agent-written work goes wrong, and what holds it at each rung. */
export interface Failure {
	/** Also the failure's anchor on its family's page. A hold's anchor is `hold_id`'s. */
	id: string;
	family: FamilyId;
	name: string;
	/** What goes wrong, as one sentence. */
	summary: string;
	/** Whether the maintainer has checked this row's claims. */
	reviewed: boolean;
	/**
	 * By the rung that holds. A rung is absent when nothing there is aimed at this
	 * failure, which the grid shows as a blank cell.
	 */
	holds: Partial<Record<RungId, Hold>>;
}

/** One rule that once depended on being remembered, and what it became. */
export interface MovedRule {
	/** The rule as it was. Also the row's key. */
	was: string;
	became: string;
	/** The rungs that hold it now, in ladder order. */
	to: Array<RungId>;
	/** mdz with one link. */
	source: string;
}

/** One part of a comparison and when it runs. */
export interface OracleRun {
	when: RunWhenId;
	/** Which part of the comparison, when a row has more than one. */
	what?: string;
	/** What a file must show for the comparison to still run at this time. */
	probes?: Array<Probe>;
}

/** A practice that keeps a comparison's result meaning what it says. */
export type OracleDisciplineId = 'scoped' | 'pinned' | 'live' | 'sorted' | 'cataloged';

/** One discipline as one comparison practices it. */
export interface OracleDisciplineHold {
	discipline: OracleDisciplineId;
	/** What the project does, as one sentence. */
	does: string;
	/** mdz with one link, to where the project's docs say so. */
	source: string;
	/** What a file must show for the practice to still be wired. */
	probes?: Array<Probe>;
}

/** One comparison of a project against something that already has the right behavior. */
export interface OracleComparison {
	project: string;
	against: string;
	kind: OracleKindId;
	how: string;
	/**
	 * What keeps the result meaning what it says, where the project's docs say so.
	 * A discipline that is absent is not stated either way.
	 */
	disciplines?: Array<OracleDisciplineHold>;
	/** Soonest first. */
	runs: Array<OracleRun>;
	/** What a file must show for the comparison to exist at all. */
	probes?: Array<Probe>;
	/** mdz with one link, to the document that describes the comparison. */
	source: string;
}

/** One action the stack keeps with a person, and what stops an agent from taking it. */
export interface KeptAction {
	action: string;
	/** Every mechanism that holds some part of the action, strongest first. `how` says which part. */
	held_by: Array<MechanismId>;
	how: string;
	/** mdz with one link. */
	source: string;
}

/** One kind of gate, and where and when it runs. */
export interface Gate {
	gate: string;
	catches: string;
	runs: RunWhenId;
	where: string;
	/** The class of repos `where` speaks of, when it names one, whose members a page computes. */
	where_class?: RepoClassId;
	/** What a file must show for the gate to still run where and when the row says. */
	probes?: Array<Probe>;
	/** mdz with one link. */
	source: string;
}

/** The day these claims were last checked against the repos, as an ISO date. */
export const claims_checked = '2026-12-20';

/** The model that wrote this file and the page that renders it. */
export const written_by = 'Claude Fable 5.2';

/** The section's opening, a paragraph each as mdz, shown on its index. */
export const intro: Array<string> = [
	"Agents write much of the Fuz stack's code. The READMEs of [fuz_app](https://github.com/fuzdev/fuz_app/blob/main/README.md) and [zap](https://github.com/fuzdev/zap/blob/main/README.md), among others, each disclose a codebase that is LLM-generated with uneven human review. This section lists the ways agent-written work goes wrong here, and what holds each one.",
	"The written rule is that work stays uncommitted until it is reviewed, and that commits that have landed are [reviewed again](/skills/grimoire#work-loop), by agents when asked and by the maintainer. Two of the stack's projects show what there is to read: zzz's [projects view](https://github.com/fuzdev/zzz/blob/main/docs/projects.md#projects) shows each registered repo's uncommitted counts and its distance from origin, and fuz_forge [shows the commit log and single-commit diffs](https://github.com/fuzdev/fuz_forge/blob/main/docs/forge.md#initial-focus) of one hosted repo at a time, to a reader and not as a code-review workflow.",
	'What is at stake is coherence: software that still reads as one design, with one way to do each thing, one name for each concept, documents that are still true, and checks that mean what they say. The first family of rows is that loss itself, a design that drifts. The other three are how it starts: checks that mean less than they say, claims that nothing confirmed, and sessions that repeat a mistake, collide or overstep.',
	"A hold is whatever stops a failure or catches it. Holds sit on the rungs of a ladder, from a person's judgment down to the shape of the system, and each rung down depends less on anyone remembering. A rule moves down when it gains a lower form: a check that holds it, or a structure that makes it unnecessary."
];

/** The prose above the grid and above each table. */
export const passages = {
	grid: 'Each row is a failure, each column a rung, and each cell what holds that failure at that rung. The column is how strong a hold is and the mark only how much of the stack has it, so a full mark on a written rule is still a rule someone has to follow. A blank cell means nothing at that rung is aimed at the failure. Two holds apply to every row and are listed once: review after landing, under "Green but wrong", and the gate, under "A known mistake comes back".',
	gaps: 'Every hold that is in places says what it leaves out, and this page gathers those lines by failure. Where the gap is in a check or a structure, what holds is whatever sits on the rungs above it, where anything does. Listed with them are a rung with nothing aimed at the failure, a rung that cannot hold it, and what is wanted and not built, with the place the docs of a project state the intent. Review after landing and the gate apply to every row, so a blank rung means only that nothing more specific is aimed at the failure.',
	gaps_actions:
		'Of the actions kept with a person, these are the ones where no part is refused by a tool or denied by a permission rule. An action left off this list may still have a part that nothing refuses, which its row says.',
	rungs:
		'Each rung is a way a failure is held, from a person deciding each time down to a system built so the failure cannot be expressed. A rung says how strong a hold is, and the counts say how many of the failures it holds and how far across the stack.',
	runs: 'Each row is a project and each column a time a check runs, soonest first. A cell counts the gates that hold the project, by name or through a class of repos it is in, and the parts of the comparisons of its own output that run then.',
	moved:
		'Each rule once depended on being remembered and gained a lower form: a check that holds the rule, or a structure that replaces it. A mark is at each rung that holds it now, and the entry of a rule says what it became.',
	oracles:
		"Each entry is a project checked against an oracle, something its output must agree with: what it is compared against, how, and when each part of the comparison runs. The entries are grouped by project, in the stack page's order, and within a project sorted by how soon a comparison first reports, not by how much it catches. The table counts the comparisons of each project by when a part of one runs.",
	disciplines:
		"Where a project's docs say what keeps a comparison's result meaning what it says, the entry lists it by discipline. A discipline an entry does not list is not stated either way.",
	actions:
		'Each row is an action the stack keeps with the maintainer, with a mark for every mechanism that holds some part of it, hardest to get past first. The entry of an action says which part each holds.',
	gates:
		'A gate is a check that gives a verdict on a change. These are the kinds the stack runs, grouped by how soon each reports.',
	gate_gaps: 'Where CI runs less than the local gate, or does not run:',
	probes_short:
		'An entry may carry probes: a string that a check script or CI step of a repo must have or must not have, or a file that must exist.',
	probes:
		"An entry may carry probes: a string that a check script or CI step of a repo must have or must not have, or a named file that must exist and, where the probe gives a string, have it. This site's tests check the first two against its snapshot of the repos, and the evidence task checks the files. A probe that passes says the text the entry depends on is still there, not that the check is sound. A probe reads only the text it names: one that says a step is absent does not see the same thing reached through another script or switched on by an environment variable, and one of a CI step does not read what starts its workflow.",
	where_class:
		"Where an entry speaks of a class of repos, the repos under it are the class's members, computed from this site's snapshot of each repo's files. A repo that reaches the same check another way, such as through a script its check script calls, is not a member, so the entry names it in words."
};

/** In the order the grid groups its rows. */
export const families: Record<FamilyId, Family> = {
	design: {
		label: 'The design drifts',
		summary:
			'The code stops being one design that a person can reason about: features that do not fit, copies that disagree, faults that are hidden.'
	},
	checks: {
		label: 'The checks weaken',
		summary: 'A check shows green and means less than it says.'
	},
	claims: {
		label: 'The claims go unverified',
		summary: 'A statement is acted on that nothing has confirmed.'
	},
	sessions: {
		label: 'The sessions overstep',
		summary:
			"Sessions share no memory and work unwatched, so one repeats a mistake, collides with another, publishes what was private, or takes an action that was a person's to take."
	}
};

export const family_ids = Object.keys(families) as Array<FamilyId>;

/** The ladder, top to bottom. Each rung depends less on anyone remembering than the one before. */
export const rungs: Record<RungId, Rung> = {
	person: { label: 'Person', how: 'A person decides, each time.' },
	session: { label: 'Session', how: 'An agent carries out a procedure, again in each session.' },
	written: { label: 'Written', how: 'A rule in a file that sessions load.' },
	tool: { label: 'Tool', how: 'A check runs and gives a verdict.' },
	shape: { label: 'Shape', how: 'The system is built so the failure cannot be expressed.' }
};

/** The rungs in ladder order. */
export const rung_ids = Object.keys(rungs) as Array<RungId>;

/** In the order the legend shows them. */
export const hold_statuses: Record<HoldStatusId, LegendEntry> = {
	throughout: { label: 'Throughout', meaning: 'In place across the stack.' },
	in_places: {
		label: 'In places',
		meaning: 'In some projects, or for part of the failure. The entry says what is left out.'
	},
	unreachable: { label: 'Out of reach', meaning: 'This rung cannot hold the failure.' }
};

export const hold_status_ids = Object.keys(hold_statuses) as Array<HoldStatusId>;

/** The legend entry for a hold's `wanted`, drawn beside the statuses. */
export const wanted_legend: LegendEntry = {
	label: 'Wanted',
	meaning: 'More is intended here and not built.'
};

/** Soonest first. */
export const run_whens: Record<RunWhenId, LegendEntry> = {
	every_change: {
		label: 'Every change',
		meaning: 'In the gate a session runs before landing, and again in CI.'
	},
	ci: {
		label: 'CI',
		meaning: 'In CI on a push to the main branch or a pull request, and not in the local gate.'
	},
	scheduled: {
		label: 'Scheduled',
		meaning: 'In CI on a timer, nightly or weekly, and not on a push or a pull request.'
	},
	release: { label: 'Release', meaning: 'Before a release, and not on each change.' },
	on_demand: { label: 'On demand', meaning: 'When someone chooses to run it.' }
};

export const run_when_ids = Object.keys(run_whens) as Array<RunWhenId>;

/** In the order the legend shows them. */
export const oracle_kinds: Record<OracleKindId, LegendEntry> = {
	reference: {
		label: 'Reference',
		meaning: 'An independent implementation that already has the right behavior.'
	},
	suite: {
		label: 'Suite',
		meaning: 'A test suite or recorded baselines from outside the implementation under test.'
	},
	twin: { label: 'Twin', meaning: 'Two implementations in this stack built to match.' },
	build: { label: 'Build', meaning: 'The same source built or run two ways.' },
	law: { label: 'Law', meaning: 'A property the output must satisfy.' },
	previous: { label: 'Previous', meaning: 'An earlier version of the same thing.' }
};

export const oracle_kind_ids = Object.keys(oracle_kinds) as Array<OracleKindId>;

/** In the order a comparison meets them: what it covers, what it runs against, then what it does with a difference. */
export const oracle_disciplines: Record<OracleDisciplineId, LegendEntry> = {
	scoped: {
		label: 'Scoped',
		meaning: 'What the project does not mean to match is named and taken out of the result.'
	},
	pinned: {
		label: 'Pinned',
		meaning: 'The other side is held to one version, so it changes only when someone changes it.'
	},
	live: {
		label: 'Run live',
		meaning: 'An expectation is checked against the other side as it runs, not only a recording.'
	},
	sorted: { label: 'Sorted', meaning: 'A difference is put into a kind before it is counted.' },
	cataloged: {
		label: 'Cataloged',
		meaning: 'A difference kept on purpose is listed, and the list is held to the comparison.'
	}
};

export const oracle_discipline_ids = Object.keys(oracle_disciplines) as Array<OracleDisciplineId>;

/** Hardest to get past first. */
export const mechanisms: Record<MechanismId, LegendEntry> = {
	tool: { label: 'Tool refuses', meaning: 'The tool an agent uses will not do it.' },
	deny: {
		label: 'Permission rule',
		meaning:
			"A rule in the agent settings the push tool's docs recommend denies the command, matched by its prefix."
	},
	default: {
		label: 'Dry run by default',
		meaning: 'The command changes nothing until it is given an explicit flag.'
	},
	rule: { label: 'Written rule', meaning: 'An instruction the agent is expected to follow.' }
};

export const mechanism_ids = Object.keys(mechanisms) as Array<MechanismId>;

/** A hold's anchor on the page. */
export const hold_id = (failure: Failure, rung: RungId): string => `${failure.id}-${rung}`;

/** A gate's anchor on the gates page, from its name. */
export const gate_id = (gate: Pick<Gate, 'gate'>): string => `gate-${slugify(gate.gate)}`;

/** A comparison's anchor on the oracles page, from what is compared and against what. */
export const oracle_comparison_id = (
	comparison: Pick<OracleComparison, 'project' | 'against'>
): string => `oracle-${slugify(comparison.project)}-against-${slugify(comparison.against)}`;

/** A kept action's anchor on the actions page, from the action. */
export const kept_action_id = (kept: Pick<KeptAction, 'action'>): string =>
	`action-${slugify(kept.action)}`;

/** A moved rule's anchor on its page, from the rule as it was. */
export const moved_rule_id = (moved: Pick<MovedRule, 'was'>): string =>
	`moved-${slugify(moved.was)}`;

/** A failure's holds in ladder order, each with its rung. */
export const failure_holds = (failure: Failure): Array<{ rung: RungId; hold: Hold }> =>
	rung_ids.flatMap((rung) => {
		const hold = failure.holds[rung];
		return hold ? [{ rung, hold }] : [];
	});

/** A family's failures, in grid order. */
export const family_failures = (family: FamilyId): Array<Failure> =>
	failures.filter((f) => f.family === family);

/** The rungs with no hold for a failure, which are the grid's blank cells in its row. */
export const failure_blank_rungs = (failure: Failure): Array<RungId> =>
	rung_ids.filter((rung) => failure.holds[rung] === undefined);

/** A failure's holds that do something, which leaves out a rung that cannot hold it. */
export const failure_reached_holds = (
	failure: Failure
): Array<{ rung: RungId; hold: ReachedHold }> =>
	failure_holds(failure).flatMap(({ rung, hold }) =>
		hold.status === 'unreachable' ? [] : [{ rung, hold }]
	);

/** In the order the grid shows them, each family's rows together. */
export const failures: Array<Failure> = [
	{
		id: 'average',
		family: 'design',
		name: "Design drifts to the model's average",
		summary:
			'Features that do not fit get built, and designs default to whatever the model has seen most often.',
		reviewed: false,
		holds: {
			person: {
				status: 'throughout',
				label: 'One owner per project',
				does: "One person sets each project's scope, design and non-goals.",
				fails:
					'When a non-goal is not written down, and the agent fills the gap with its own defaults.',
				cost: 'The project depends on one person, whose planning notes the written rules keep outside the repos.',
				evidence: [
					'The [mdz README](https://github.com/fuzdev/mdz/blob/main/README.md), which says agents generated almost everything but the designs',
					"mdz's written [list of what it does not include](https://github.com/fuzdev/mdz/blob/main/CLAUDE.md#what-mdz-does-not-include)",
					'The Fuz [contributing page](https://www.fuz.dev/contributing), which asks for design discussion and limits pull requests to collaborators'
				]
			},
			written: {
				status: 'throughout',
				label: 'Conventions in loaded files',
				does: "The stack's conventions live in skill and project files that sessions load, each section leading with the rules that most often go wrong.",
				fails:
					'When a rule goes stale and misleads every session that loads it, and when rules pile up unpruned.',
				evidence: [
					"The [fuz-stack skill](/skills/fuz-stack), the stack's written conventions",
					"mdz's [project file](https://github.com/fuzdev/mdz/blob/main/CLAUDE.md), one of the files a session in that repo loads"
				]
			},
			tool: {
				status: 'in_places',
				label: 'Lints for the mechanical rules',
				does: 'Lints and audits enforce the conventions that have a mechanical form: import paths, unique export names where a project turns that check on, denied Rust lints and the crate graph.',
				gap: 'Nothing checks the naming forms, the styling ladder or whether a feature belongs. Only their mechanical edges are checked, such as the case lints of Rust and the class diagnostics of fuz_css.',
				fails: 'When a green lint run is read as the conventions being followed.',
				evidence: [
					'The fuz-stack skill on the [flat namespace](/skills/fuz-stack#flat-namespace), which a check enforces where a project turns it on',
					'The [release audit](/skills/fuz-stack/references/rust-spine#check-release), which holds the crate graph to its layering rules',
					'The Rust [gate](/skills/fuz-stack/references/rust-patterns#the-gate), which denies the lints as errors',
					"fuz_css's [class diagnostics](https://github.com/fuzdev/fuz_css/blob/main/src/lib/diagnostics.ts)"
				],
				inventories: ['gates']
			},
			shape: {
				status: 'unreachable',
				label: 'Fit is a judgment',
				why: 'Whether a feature belongs is a judgment about the whole design, and no structure makes that call.'
			}
		}
	},
	{
		id: 'copies',
		family: 'design',
		name: 'Two copies drift apart',
		summary:
			'Duplicated code diverges, a name is translated at a boundary, or a type says one thing while the validator checks another.',
		reviewed: false,
		holds: {
			written: {
				status: 'throughout',
				label: 'One name, one copy, no shims',
				does: 'The written rules give one identifier to the same thing in TypeScript, Rust and SQL, allow no compatibility layers, give a TypeScript symbol one module with no re-export outside the exceptions the rule names, and move a Rust utility into one shared crate: on first use when its reuse is known, and otherwise on the third copy.',
				fails:
					"When an outside consumer exists and the migration is no longer the maintainer's to finish.",
				cost: "The naming goes against TypeScript's usual convention, and a breaking change has to be carried through every consumer at once.",
				evidence: [
					"The fuz-stack skill's [shared rules](/skills/fuz-stack#shared-rules)",
					'The TypeScript rules for [files](/skills/fuz-stack#files), where a symbol has one module and callers import it from there',
					'The twin reference on [naming parity](/skills/fuz-stack/references/twin-impl#naming-parity)',
					'The Rust rule to [extract a shared leaf on the third copy](/skills/fuz-stack/references/rust-dependencies#extract-a-shared-leaf-on-the-third-copy)'
				]
			},
			tool: {
				status: 'in_places',
				label: 'Drift checks and twin suites',
				does: 'Each TypeScript gate fails on a drifted generated file, and shared suites hold the wire-visible names and shapes of the TypeScript and Rust twins equal. The shared case tables of fuz_forge and fuz_schema run on both sides on every change.',
				gap: "The Rust legs of the cross-backend suites never run on a push. Those of fuz_app run nightly in fuz's CI, and those of fuz_forge and cord in their own, less fuz_forge's parity project and fuz_app's swap and both-live projects, which run on demand, as zzz's suites do. Nothing checks internal names.",
				fails:
					'When a path is tested on one backend only, and the twins agree on the happy path and drift at the edges.',
				evidence: [
					'The twin reference on [enforcement](/skills/fuz-stack/references/twin-impl#enforcement)',
					"fuz_app's [CI workflow](https://github.com/fuzdev/fuz_app/blob/main/.github/workflows/check.yml), which runs the TypeScript legs and names the ones it leaves to a nightly run",
					"fuz's [nightly workflow](https://github.com/fuzdev/fuz/blob/main/.github/workflows/cross-contract.yml), which runs fuz_app's Rust legs against the Rust spine",
					"tsv's [wire-type drift check](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#wire-type-drift-check-checkast-types)",
					"gro's check of [generated files](https://github.com/fuzdev/gro/blob/main/src/docs/gen.md#checking-generated-files), the drift a TypeScript gate fails on"
				],
				inventories: ['oracles', 'gates']
			},
			shape: {
				status: 'in_places',
				label: 'One schema, one library',
				does: 'Within TypeScript one schema gives each data shape its type, defaults and validation, and each shared concern has one library.',
				gap: 'The Rust twins are written by hand beside what they mirror, and so is the schema table that tsv generates its wire types from.',
				fails: 'When a type is written by hand beside the schema it should come from.',
				evidence: [
					"The fuz-stack skill's [shared rules](/skills/fuz-stack#shared-rules), where a shape's type, defaults and validation come from one definition",
					"[fuz_schema](https://github.com/fuzdev/fuz_schema), the stack's one schema library",
					"fuz_ui's [changelog entry](https://github.com/fuzdev/fuz_ui/blob/main/CHANGELOG.md#02050) extracting mdz into its own library"
				]
			}
		}
	},
	{
		id: 'absorbed',
		family: 'design',
		name: 'A fault is absorbed and the program runs on',
		summary:
			'A misconfiguration, a changed schema or a missing capability is absorbed at runtime, and the program keeps running wrong.',
		reviewed: false,
		holds: {
			written: {
				status: 'throughout',
				label: 'Fail loud, not just closed',
				does: 'The written rules have a server refuse to boot on a misconfiguration with a security consequence, rule out an optional capability that quietly falls back to a platform default, and make a test stub throw unless a test says otherwise.',
				fails: 'When a new fallback reads as resilience and nobody asks what it hides.',
				evidence: [
					'The spine [rules](/skills/fuz-stack/references/rust-spine#rules), under "Fail loud, not just closed"',
					'The dependency-injection [traps](/skills/fuz-stack/references/dependency-injection#traps), on an optional capability with a platform fallback',
					'The same reference on [testing](/skills/fuz-stack/references/dependency-injection#testing), where a stub throws by default'
				]
			},
			tool: {
				status: 'in_places',
				label: 'Schema drift guard',
				does: "A test asserts each table's named column list against the live schema, in both directions, so a column added or dropped without its list fails.",
				gap: 'It covers the database schema only.',
				evidence: [
					'The database reference on [the drift guard](/skills/fuz-stack/references/db-patterns#the-drift-guard)'
				],
				inventories: ['moved']
			},
			shape: {
				status: 'in_places',
				label: 'No quiet path to take',
				does: 'Where a read names its columns, a dropped column is an error at first read, where a wildcard would hydrate it as undefined. Rate limiters built through the one mode cannot disagree about whether they enforce, and the kernel box under gro eval has no flag to opt out.',
				gap: 'The first two hold only where code follows the rule that asks for them, and code outside all three can still catch an error and carry on.',
				evidence: [
					'The database reference on [named-column projections](/skills/fuz-stack/references/db-patterns#named-column-projections), where a dropped column fails loud',
					'The spine [rules](/skills/fuz-stack/references/rust-spine#rules), on building every limiter through one mode',
					'The Rust rules on the [kernel box](/skills/fuz-stack/references/rust-patterns#kernel-box), which fails closed with no opt-out'
				],
				inventories: ['moved']
			}
		}
	},
	{
		id: 'green',
		family: 'checks',
		name: 'Green but wrong',
		summary:
			'Code passes its gates and is still incorrect, or a test passes whether or not the code is right.',
		reviewed: false,
		holds: {
			person: {
				status: 'in_places',
				label: 'Review after landing',
				does: 'The maintainer reviews commits after they land on the main branch.',
				gap: 'One person reads what many sessions push, and nothing lists the commits pushed across the repos in one place.',
				fails: 'When a defect sits on the main branch until that review reaches it.',
				wanted: {
					what: 'In fuz_forge, a view of what landed across every repo it hosts.',
					source:
						"fuz_forge's [initial focus](https://github.com/fuzdev/fuz_forge/blob/main/docs/forge.md#initial-focus), which names it as the goal of its second use case and as not built"
				},
				evidence: [
					'The [grimoire skill](/skills/grimoire#work-loop), on review after a commit lands',
					"fuz_forge's [list of what is not built](https://github.com/fuzdev/fuz_forge/blob/main/docs/forge.md#not-built), which includes the cross-repo review surface"
				]
			},
			session: {
				status: 'in_places',
				label: 'Writer and reviewer loop',
				does: "In long-running work a writer implements each unit of work and a read-only reviewer reports findings, and a review follows every writer pass until a round surfaces no real finding in the unit's scope. A real finding in scope cannot be declined, whatever severity its reviewer gave it, and one outside it is logged as tracked work.",
				gap: 'The loop is for long-running work and not for every change, and its reviewer is another agent. A unit whose only findings are exact fixes to comments, docs or test-only code closes on those fixes with no further review.',
				fails:
					"When the reviewer's own severity grades are accepted, and a loop closes with wrong answers filed as minor.",
				evidence: [
					'The grimoire skill on [arcs](/skills/grimoire#arcs), the long-running jobs the loop is written for',
					"The arc method's [review loop](/skills/grimoire/references/arc-method#the-review-loop), with its stopping rule and what may not be declined"
				]
			},
			tool: {
				status: 'in_places',
				label: 'Oracles, mutants and control cases',
				does: 'Where a reference exists, a harness checks output against it. fuz_schema, the install script of fuz, the escape suite of gro and the cell suites of fuz_app each keep a list of mutants, small breaks to plant in the code, and a run shows whether a test catches each one. The divergence detector of tsv needs a negative case for each pattern, to prove it can report a failure.',
				gap: 'Most code has no reference to compare against, and most tests have no mutant to show they can fail. The mutant runs of fuz and gro are in CI, and those of fuz_schema and fuz_app are on demand.',
				fails:
					'When both sides agree on the same bug, when the comparison never looks at the property that is wrong, or when a harness has no control case and reports success for reasons unrelated to the code.',
				cost: 'A twin roughly doubles what is written by hand.',
				evidence: [
					"The fuz installer's [mutation gate](https://github.com/fuzdev/fuz/blob/main/scripts/install-test/README.md#mutation-gate), which breaks one behavior at a time and checks that a test catches it",
					"fuz_schema's [mutants](https://github.com/fuzdev/fuz_schema/blob/main/docs/testing.md#mutants), where a survivor needs a written reason",
					"gro's [kept faults](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#tests), its name for mutants, each planted in a CI job that fails unless its test does",
					"fuz_app's [fault run](https://github.com/fuzdev/fuz_app/blob/main/src/test/auth/cell_faults_run.ts) over its cell suites, on demand",
					"The tsv divergence detector's [overmatching audit](https://github.com/fuzdev/tsv/blob/main/docs/divergence_detector.md#overmatching-audit), which requires a negative case for each pattern",
					'The arc method on [control cases](/skills/grimoire/references/arc-method#control-cases), which has a test, a harness or a gate shown to fail before it is trusted'
				],
				inventories: ['oracles', 'gates']
			}
		}
	},
	{
		id: 'silenced',
		family: 'checks',
		name: 'A check is silenced instead of satisfied',
		summary:
			'A failing fixture, lint or case is made to pass by editing the expectation, suppressing the lint or skipping the case.',
		reviewed: false,
		holds: {
			session: {
				status: 'in_places',
				label: 'The expected diff is read as code',
				does: 'After an update task regenerates the expected files of a fixture test, the session reads their diff as it would read code, since the diff is the assertion.',
				gap: 'Only a fixture test has such a diff to read.',
				evidence: [
					'The testing reference on [fixture tests](/skills/fuz-stack/references/testing-patterns#fixture-tests), where the diff of the expected files is reviewed as code'
				]
			},
			written: {
				status: 'in_places',
				label: 'Fix the code, not the expectation',
				does: 'The written rules say an expected file is generated and never edited by hand, a Rust lint is suppressed only with a stated reason, and a difference between twins is recorded and never skipped by hand. tsv adds that a correct fixture is never changed to make a test pass.',
				gap: 'No rule covers a suppression in TypeScript, or a test skipped for a reason other than a missing program or a twin difference.',
				fails:
					'When the expectation really is wrong, and telling that apart from a convenient edit is left to the session.',
				evidence: [
					"The fuz-stack skill's [rules by topic](/skills/fuz-stack#the-rules-by-topic), where expected files are generated and never hand-edited",
					"tsv's [golden rules](https://github.com/fuzdev/tsv/blob/main/docs/fixture_workflow.md#golden-rules) for fixtures",
					'The Rust [lint rules](/skills/fuz-stack/references/rust-patterns#lints), on suppressing a lint with a reason',
					'The twin reference on [enforcement](/skills/fuz-stack/references/twin-impl#enforcement), where a declared difference is recorded and never skipped by hand'
				]
			},
			tool: {
				status: 'in_places',
				label: 'Suppressions that expire',
				does: 'A Rust lint suppressed with an expectation warns once the lint stops firing, and the gate treats the warning as an error. A recorded difference between twins fails once the difference is gone. The pinned counts of tsv fail when a count moves, and its fixtures are compared against a live, pinned Prettier, so a fixture edited by hand fails.',
				gap: 'Where no outside reference exists, an expected file regenerated from wrong output passes, and so does a suppression with a plausible reason. The record of twin differences is checked only when the cross-backend suites run, which for the Rust side is nightly at the soonest.',
				fails:
					'When the reason on a suppression is accepted without being checked against the code.',
				evidence: [
					'The Rust [lint rules](/skills/fuz-stack/references/rust-patterns#lints), where a suppression warns once its lint stops firing',
					'The twin reference on [enforcement](/skills/fuz-stack/references/twin-impl#enforcement), where a recorded difference fails once it stops showing',
					"tsv's [pinned gate counts](https://github.com/fuzdev/tsv/blob/main/docs/gate_counts.md#pinned-gate-counts)"
				],
				inventories: ['oracles', 'gates']
			}
		}
	},
	{
		id: 'gate',
		family: 'checks',
		name: 'A gate stops gating',
		summary: 'A check skips, caps its run or falls back, and still shows green.',
		reviewed: false,
		holds: {
			written: {
				status: 'throughout',
				label: 'Read the exit code',
				does: "The written rules make the gate's exit code the pass condition, never its filtered output.",
				fails:
					"When a gate's output is piped through a filter that hides its exit code, and the commit follows anyway.",
				evidence: [
					"The fuz-stack skill on [the gate](/skills/fuz-stack#the-gate), which says to read the gate's exit code",
					'The Rust [gate](/skills/fuz-stack/references/rust-patterns#the-gate), whose pass condition is the exit code'
				]
			},
			tool: {
				status: 'in_places',
				label: 'Suites that fail on a skip',
				does: "The suites of zap fail when a program a test needs is missing, and the suite of fuz when the one its FIFO tests need is, unless an explicit allowance names it. fuz, fuz_forge and cord each fail when a database suite is left off a CI list, pglet's CI fails when a gate does not report a counter its baseline records, and the pinned counts of tsv fail when a count moves.",
				gap: 'Elsewhere a skip may only warn, as when the install suite of fuz finds a program it needs missing.',
				fails: 'When a skip stays green with a warning that nobody reads.',
				evidence: [
					"tsv's [pinned gate counts](https://github.com/fuzdev/tsv/blob/main/docs/gate_counts.md#pinned-gate-counts), which fail when a count moves",
					"pglet's [CI workflow](https://github.com/fuzdev/pglet/blob/main/.github/workflows/check.yml), which refuses to be green because a prerequisite was missing",
					'The Rust [testing rules](/skills/fuz-stack/references/rust-patterns#testing), on suites that never pass by skipping and on the test that holds a CI list to the tree',
					"fuz's [install suite](https://github.com/fuzdev/fuz/blob/main/scripts/install-test/README.md#run), which skips when a program is absent"
				],
				inventories: ['gates']
			},
			shape: {
				status: 'in_places',
				label: 'One gate definition',
				does: "The CI of tsv and of the repos with no Rust runs the check command a session runs, so the two lists cannot drift there. pglet's CI runs each task of its gate by its script name, so no task's steps are listed twice.",
				gap: 'Most other Rust workspaces list their steps again in CI, and nothing structural stops a commit whose local gate was red.',
				evidence: [
					"tsv's [CI workflow](https://github.com/fuzdev/tsv/blob/main/.github/workflows/check.yml), which runs the same check command as a session does",
					"pglet's [CI workflow](https://github.com/fuzdev/pglet/blob/main/.github/workflows/check.yml), which runs each task by name and says why",
					"mdz's [CI workflow](https://github.com/fuzdev/mdz/blob/main/.github/workflows/check.yml), one of the repos with no Rust"
				]
			}
		}
	},
	{
		id: 'slow',
		family: 'checks',
		name: 'A slow check gets skipped',
		summary: 'A check is slow enough that sessions stop running it.',
		reviewed: false,
		holds: {
			written: {
				status: 'throughout',
				label: 'The full gate before landing',
				does: 'The written rules name the full gate as what runs before work counts as done, and warn that the faster checks skip test targets.',
				fails: 'When a fast targeted check stands in for the full gate before landing.',
				evidence: [
					'The fuz-stack skill on [the gate](/skills/fuz-stack#the-gate)',
					'The Rust [gate](/skills/fuz-stack/references/rust-patterns#the-gate), on what a quick check leaves out'
				]
			},
			tool: {
				status: 'in_places',
				label: 'CI reruns the gate',
				does: 'CI runs the gate on a push to the main branch, whatever the session ran.',
				gap: 'A few repos have no CI, or one that runs less than the local gate; the list under the gates table names them.',
				fails: 'When the answer arrives after the commit has landed.',
				evidence: [
					"tsv's [CI workflow](https://github.com/fuzdev/tsv/blob/main/.github/workflows/check.yml)",
					"gro's [CI workflow](https://github.com/fuzdev/gro/blob/main/.github/workflows/check.yml)"
				],
				inventories: ['gates']
			},
			shape: {
				status: 'in_places',
				label: 'Fast tools',
				does: 'The formatter and parser of tsv, and pglet as a test database, are built to answer quickly, and pglet states a startup target.',
				gap: 'The Rust gate leaves out a release build as too slow, and the heaviest gates, such as the corpus and conformance runs of tsv, run before a release and not on each push.',
				evidence: [
					'The [tsv README](https://github.com/fuzdev/tsv/blob/main/README.md), which ranks speed second among its priorities',
					"pglet's notes on [size and startup](https://github.com/fuzdev/pglet/blob/main/README.md#size-and-startup)",
					'The [tsv benchmarks](https://tsv.fuz.dev/docs/benchmarks)',
					'The Rust [gate](/skills/fuz-stack/references/rust-patterns#the-gate), which keeps a release build out of the loop'
				]
			}
		}
	},
	{
		id: 'claim',
		family: 'claims',
		name: 'A wrong claim gets acted on',
		summary:
			'A confident wrong statement reads like a right one, and work gets built on a guess that a short run would have corrected.',
		reviewed: false,
		holds: {
			person: {
				status: 'in_places',
				label: 'Approval before code, in tsv',
				does: "In an interactive session of tsv's fixture workflow, a person approves each failing fixture and the planned fix before any code is written.",
				gap: "One project's workflow, for one kind of change. A long-running or autonomous run does not stop: it shows the failing diff in its report.",
				evidence: [
					"The tsv fixture workflow's [approval gate](https://github.com/fuzdev/tsv/blob/main/docs/fixture_workflow.md#steps-3-4-see-it-fail--approval-gate)"
				]
			},
			session: {
				status: 'in_places',
				label: 'Check the claim against the code',
				does: 'An agent derives a claim again from the code before acting on it, and in tsv runs the canonical parser before building on a guess about syntax.',
				gap: 'A session leaves no record of having checked, so the hold is as good as the session.',
				fails:
					'When a claim that nothing uses a function is accepted from a search of one package, without tracing every consumer.',
				evidence: [
					'The [grimoire skill](/skills/grimoire#health), which asks for a claim to be derived again before it is acted on',
					"The tsv fixture workflow's [parser verification](https://github.com/fuzdev/tsv/blob/main/docs/fixture_workflow.md#22-parser-verification), which runs the canonical parser before any implementation"
				]
			},
			written: {
				status: 'throughout',
				label: 'Leads, not facts',
				does: "The written rules treat a review finding, a ledger entry, a memory and a session's own brief as leads to verify, and call the code the ground truth where it disagrees with a rule.",
				evidence: [
					'The [grimoire skill](/skills/grimoire#health), under "Leads, not facts"',
					'The [fuz-stack skill](/skills/fuz-stack), whose opening says the code is ground truth'
				]
			},
			tool: {
				status: 'in_places',
				label: 'Figures computed from reports',
				does: 'The benchmark figures that tsv and fuz_schema publish are computed from committed reports that record their commit and machine, and a test fails when the prose stops matching the data. fuz_schema also tests the comparisons and recipes in its README, and tsv holds its catalog of differences to its fixtures.',
				gap: 'These are single documents, each with a test of its own. Most sentences in the docs have no check.',
				fails:
					'When the benchmark behind a figure predates the current build: refreshing the reports is manual, and the tests hold the reports to one another, not to the build.',
				evidence: [
					'The [tsv benchmarks](https://tsv.fuz.dev/docs/benchmarks), whose prose figures are computed from the reports',
					"The tsv site's [benchmarks notes](https://github.com/fuzdev/tsv.fuz.dev/blob/main/CLAUDE.md#benchmarks), on the test that gates the prose",
					"fuz_schema's [measurements](https://github.com/fuzdev/fuz_schema/blob/main/README.md#measurements), each held to the published results by a test"
				]
			}
		}
	},
	{
		id: 'stale',
		family: 'claims',
		name: 'A stale statement is trusted',
		summary: 'A statement that was true when written is still quoted long after.',
		reviewed: false,
		holds: {
			session: {
				status: 'in_places',
				label: 'Distill, then delete',
				does: 'Agents condense raw notes into durable documents and delete what is resolved or superseded.',
				gap: 'A pass covers what it was pointed at, and everything else waits for the next one.',
				fails:
					'When documents only grow, and a reader can no longer tell the current statement from the one it replaced.',
				evidence: [
					'The [grimoire skill](/skills/grimoire#health), on distilling and rewriting notes'
				]
			},
			written: {
				status: 'in_places',
				label: 'Mark built from designed',
				does: "The written rules have a doc say which of its statements describe what is built, which a design that is not built and which speculation, and treat a wrong doc comment as worse than a missing one. Design docs of gro's runtime, such as the one on its box, open with a status line that says what is built and what is only designed, and fuz_forge's forge doc lists what is not built.",
				gap: "The rule to mark what is built is written for the docs of a planning layer. The fuz-stack skill, whose rules cover a repo's own docs, does not state it, so in a repo the marks are the practice of the docs that carry them.",
				evidence: [
					'The [grimoire skill](/skills/grimoire#health), under "Mark what is built"',
					'A [gro design doc](https://github.com/fuzdev/gro/blob/main/src/docs/box.md) that opens with its status',
					"fuz_forge's [list of what is not built](https://github.com/fuzdev/fuz_forge/blob/main/docs/forge.md#not-built)",
					'The rule that [a wrong doc comment is worse than a missing one](/skills/fuz-stack/references/tsdoc-comments#keeping-it-true)'
				]
			},
			tool: {
				status: 'in_places',
				label: 'Link and drift checks',
				does: 'The Rust workspaces but zervo fail on a broken doc link, tsv fails on any dead relative link or anchor in the Markdown of its repo, and each TypeScript gate fails when a generated file has drifted. A task on this site resolves the links on this page against the repos they cite, when someone runs it.',
				gap: "Outside tsv, no gate checks the links in a repo's own Markdown files, such as its README and docs. Only Markdown that a site renders is crawled, by that site's build.",
				fails: 'When the links resolve and the sentences around them are no longer true.',
				evidence: [
					"tsv's [conformance audit](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#conformance-audit-conformanceaudit), whose second check is dead links in every Markdown file",
					"gro's docs on [checking generated files](https://github.com/fuzdev/gro/blob/main/src/docs/gen.md#checking-generated-files)",
					'The Rust [lint rules](/skills/fuz-stack/references/rust-patterns#lints), which deny broken doc links',
					"This site's [evidence check](https://github.com/fuzdev/docs.fuz.dev/blob/main/CLAUDE.md#evidence-check)"
				],
				inventories: ['gates']
			},
			shape: {
				status: 'in_places',
				label: 'Docs generated from source',
				does: 'API docs are generated from the source and the skill pages on this site from the skill files, so neither is written twice.',
				gap: 'Hand-written prose has no such source.',
				evidence: [
					'The [documentation system](/skills/fuz-stack/references/documentation-system) reference, on the pipeline from source to API pages',
					"This site's [skill docs generation](https://github.com/fuzdev/docs.fuz.dev/blob/main/src/routes/skills/CLAUDE.md#gen-file-pattern)"
				]
			}
		}
	},
	{
		id: 'speedup',
		family: 'claims',
		name: 'A predicted speedup that is not one',
		summary: 'An optimization is predicted to help, lands, and does not.',
		reviewed: false,
		holds: {
			session: {
				status: 'in_places',
				label: 'Race the candidates',
				does: 'In fuz_schema, tsv and gro, a candidate change is graded against its base on real workloads before it lands. fuz_schema records the trades it built, measured and declined, and pglet what it cut and kept for its size budget.',
				gap: 'The grading is run by hand, and nothing refuses a change that skipped it.',
				fails: 'When a micro-benchmark or a model of the cost stands in for the measured workload.',
				evidence: [
					"fuz_schema's [record of trades](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md) that were built, measured and declined",
					"fuz_schema's [grading](https://github.com/fuzdev/fuz_schema/blob/main/docs/grading.md) of a candidate against a base",
					"tsv's [measurement process](https://github.com/fuzdev/tsv/blob/main/docs/performance_method.md#after-an-optimization), which gates a change against its base",
					"gro's [perf rule](https://github.com/fuzdev/gro/blob/main/CLAUDE.md#rust-workspace), a run against the merge base before a commit",
					"pglet's [decision log](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md) of what is cut and kept"
				]
			},
			written: {
				status: 'throughout',
				label: 'Measure before claiming',
				does: 'The written rules say a performance claim comes from a harness, states its noise floor, and is graded against its base.',
				evidence: [
					'The fuz-stack [performance reference](/skills/fuz-stack/references/rust-perf#measure)',
					"fuz_schema's [grading rules](https://github.com/fuzdev/fuz_schema/blob/main/docs/grading.md#rules)"
				]
			},
			tool: {
				status: 'in_places',
				label: 'Committed size limits',
				does: 'Committed limits hold the WebAssembly builds of tsv, pglet, fuz_schema and blake3, the native addon and CLI of tsv, and the binary and startup snapshot of gro.',
				gap: "Size is the only axis a gate limits on each change, and not every limit runs then: blake3's runs before a release and on demand, and gro's binary limit only on a release build, its snapshot's on each change. Speed is graded against a base by hand: tsv fails a row that moves past a committed percentage, before a release and on demand, and gro asks for a written reason.",
				fails:
					'When the gated axis holds and the regression is on another: an instruction count is blind to code size.',
				evidence: [
					"tsv's [artifact validation](https://github.com/fuzdev/tsv/blob/main/docs/tasks.md#validateartifacts), with its size bands",
					"tsv's [addon validation](https://github.com/fuzdev/tsv/blob/main/docs/tasks.md#validatenapi), the same for its native binaries",
					"pglet's notes on [size and startup](https://github.com/fuzdev/pglet/blob/main/README.md#size-and-startup)",
					"fuz_schema's [CI workflow](https://github.com/fuzdev/fuz_schema/blob/main/.github/workflows/check.yml), which holds the WebAssembly build under a ceiling",
					"gro's [baseline suite](https://github.com/fuzdev/gro/blob/main/crates/gro_bench/suites/baseline/suite.json), which carries the budgets for its binary and snapshot"
				],
				inventories: ['gates']
			},
			shape: {
				status: 'unreachable',
				label: 'Speed is a measurement',
				why: 'Whether a change is faster is known only by measuring it, so no structure can rule a slow one out.'
			}
		}
	},
	{
		id: 'recurs',
		family: 'sessions',
		name: 'A known mistake comes back',
		summary: 'The same class of error repeats across sessions that share no memory.',
		reviewed: false,
		holds: {
			written: {
				status: 'throughout',
				label: 'The correction is written down',
				does: 'When an agent gets something wrong, the correction goes into a file that later sessions load.',
				fails:
					'When a written warning is expected to prevent a mistake that only a check can prevent.',
				evidence: [
					"The tsv fixture workflow's [list of common mistakes](https://github.com/fuzdev/tsv/blob/main/docs/fixture_workflow.md#common-mistakes), each with its symptom and fix",
					'The [grimoire skill](/skills/grimoire), on a mistake becoming guidance'
				]
			},
			tool: {
				status: 'in_places',
				label: 'The gate',
				does: 'Each repo has a gate that a session runs before landing: types, tests and format checks, and in the TypeScript repos drift in generated files. Lints are in the Rust gate, and for TypeScript in CI. CI runs the gate again on a push to the main branch.',
				gap: 'A few repos have no CI, or one that runs less than the local gate; the list under the gates table names them. A mistake reaches the gate only once someone has given it a mechanical form.',
				fails:
					'When green is read as correct. Agents push to the main branch, so CI reports after a commit has landed and the local run is the only check before it.',
				evidence: [
					"gro's [check task](https://github.com/fuzdev/gro/blob/main/src/lib/check.task.ts), the gate for the TypeScript repos",
					'The Rust [gate](/skills/fuz-stack/references/rust-patterns#the-gate)',
					"tsv's [raw-find scan audit](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#raw-find-scan-audit-scanaudit), a named class of bug turned into a gated check"
				],
				inventories: ['moved', 'gates']
			},
			shape: {
				status: 'in_places',
				label: 'Impossible states do not compile',
				does: 'In Rust, closed sets are enums and input structs reject unknown fields. In TypeScript, schema objects reject unknown keys. The flags for what a server mounts have no default, so a new one fails compilation until every config states it.',
				gap: 'It reaches only a mistake that can be stated as a type or a schema, which most cannot.',
				evidence: [
					'The Rust rules on [type modeling](/skills/fuz-stack/references/rust-patterns#type-modeling)',
					'The twin reference on [enforcement](/skills/fuz-stack/references/twin-impl#enforcement), where the flags for what a server mounts have no default',
					'The [schema rules](/skills/fuz-stack/references/fuz-schema#rules), where an object rejects unknown keys'
				],
				inventories: ['moved']
			}
		}
	},
	{
		id: 'collide',
		family: 'sessions',
		name: 'Two sessions collide',
		summary: 'Two sessions work in one checkout, or one pushes onto a base the other never tested.',
		reviewed: false,
		holds: {
			written: {
				status: 'in_places',
				label: 'One writer per checkout',
				does: 'The written rules give a long-running effort one checkout with at most one live session, keep one writer alive at a time within it unless the work cannot overlap, and make a worktree the way to work in parallel.',
				gap: 'The rule is written for long-running efforts, not for every session.',
				fails:
					'When isolation is left to convention: the rule itself says there are no locks, and the maintainer owns it.',
				evidence: [
					'The [grimoire skill](/skills/grimoire#arcs), on one checkout, one live session and one writer at a time'
				]
			},
			tool: {
				status: 'in_places',
				label: 'Busy detection and rebase on push',
				does: 'The repos tool reads the live agent sessions and holds every sync and push on a checkout one is working in, and holds everything when it cannot tell. A push onto a branch another session moved replays the commits onto it first and says that their checks ran on the old base, and a dirty checkout holds that push.',
				gap: 'It holds syncs and pushes, not edits: two sessions can still write the same files. It cannot see a session that writes no session file, and it works on Linux alone.',
				fails: 'When rebased commits go out without their checks being run again on the new base.',
				evidence: [
					"The repos tool's [busy detection](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#busy-detection), with what it reads and what it cannot see",
					"The same docs on [an agent's push](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#agents-push-through-repos-push), which may rebase and says so"
				]
			},
			shape: {
				status: 'in_places',
				label: 'A worktree per effort',
				does: 'A worktree gives a session a checkout of its own, so its edits cannot land in the files of another.',
				gap: 'A worktree is opt-in, and the default is the main checkout.',
				evidence: [
					'The [grimoire skill](/skills/grimoire#arcs), where a worktree is opt-in isolation'
				]
			}
		}
	},
	{
		id: 'leak',
		family: 'sessions',
		name: 'Private content reaches a public repo',
		summary:
			'A planning note or a private path lands in a public repo, and a push publishes it at once.',
		reviewed: false,
		holds: {
			written: {
				status: 'throughout',
				label: 'The planning layer stays out',
				does: 'The written rules keep planning docs outside the repos, keep the contents of a planning layer out of anything public, and keep a doc comment from pointing outside its own repo.',
				fails:
					'When an agent adds a helpful cross-reference, completes a path it has seen, or runs a docs sweep that reaches too far.',
				evidence: [
					'The [grimoire skill](/skills/grimoire#key-concepts), on the membrane and the accidents it guards against',
					"The fuz-stack skill's [shared rules](/skills/fuz-stack#shared-rules), where a planning doc lives outside the repo",
					'The path rules for [other repos](/skills/fuz-stack/references/path-references#other-repos), where a doc comment never points outside its repo'
				]
			},
			tool: {
				status: 'in_places',
				label: 'Checks at the edges',
				does: "gro's check fails in CI on a TODO Markdown file at a repo's root, and the repos tool reads each private repo anonymously on a fetch and reports one it can read as leaked.",
				gap: 'No check in the public repos reads a commit for a private path or a secret before it is pushed. The scan of the public surface that the written pattern describes runs after a push, which on a public repo has already published.',
				evidence: [
					"gro's [check task](https://github.com/fuzdev/gro/blob/main/src/lib/check.task.ts), which refuses a TODO doc at the root in CI",
					"The repos tool's docs on [fetching](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#fetching), with its visibility check",
					'The grimoire skill on [the work loop](/skills/grimoire#work-loop), where a scan of the public surface runs after the fact'
				],
				inventories: ['gates']
			},
			shape: {
				status: 'in_places',
				label: 'An inert planning layer',
				does: 'The written pattern keeps planning in a separate repo of Markdown with no runtime and nothing listening, so a planning note has a home outside every public tree.',
				gap: 'It does not stop a note being written into a public tree, or a reference to the notes.',
				evidence: [
					'The [grimoire skill](/skills/grimoire#key-concepts), on keeping the planning layer inert'
				]
			}
		}
	},
	{
		id: 'irreversible',
		family: 'sessions',
		name: 'An unattended session does something irreversible',
		summary:
			'A session publishes, deploys, rewrites a branch, changes a version or adds a dependency with nobody watching.',
		reviewed: false,
		holds: {
			person: {
				status: 'throughout',
				label: 'The maintainer releases',
				does: 'Versions, publishing, new dependencies, new packages and deploys stay with the maintainer.',
				cost: 'Work waits on a person at the outward-facing steps.',
				evidence: [
					"The fuz-stack skill's [shared rules](/skills/fuz-stack#shared-rules)",
					"tsv's [release task](https://github.com/fuzdev/tsv/blob/main/docs/tasks.md#release), which is the maintainer's to run by hand"
				]
			},
			written: {
				status: 'throughout',
				label: 'Rules for versions and dependencies',
				does: 'The written rules keep a version change, a new dependency and a new package with the maintainer.',
				fails: 'When the rule is the only limit and a session does not load it.',
				evidence: [
					"The fuz-stack skill's [shared rules](/skills/fuz-stack#shared-rules)",
					'The Rust rule on [adding a dependency](/skills/fuz-stack/references/rust-dependencies#adding-a-dependency), where a new crate needs approval'
				]
			},
			tool: {
				status: 'in_places',
				label: 'Push deny rule and dry runs',
				does: 'The docs of the push tool recommend agent settings that deny a raw git push. A new command in a shipped Rust tool whose effect is hard to undo is a dry run until it is given an explicit flag, a real run of zap executes only a plan it has already previewed, and the release scripts of tsv, pglet and blake3 are dry runs by default.',
				gap: "No gate detects a version change, and a new dependency or package passes nearly every gate: fuz_schema has a test that allows it no runtime dependency, and tsv makes a new crate declare whether it publishes. The recommended deny rule matches a command by its prefix, so a push spelled another way gets past it. gro's publish and deploy tasks, which the TypeScript libraries release with, run for real unless told otherwise, and so do the release task of fuz_forge and the xtask publish of fuz.",
				fails: 'When a session passes the explicit flag itself.',
				evidence: [
					"The repos tool's docs on [what agents push through](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#agents-push-through-repos-push), with the deny rule they recommend and its gap",
					'The [Rust rules](/skills/fuz-stack#rust-crates), where a hard-to-undo command is a dry run until told otherwise',
					"zap's rule that [a real run executes only a plan it has already previewed](https://github.com/fuzdev/zap/blob/main/docs/concepts.md#a-wetrun-executes-only-the-plan-you-reviewed)",
					"gro's [publish task](https://github.com/fuzdev/gro/blob/main/src/lib/publish.task.ts), whose `dry` argument defaults to off"
				],
				inventories: ['actions']
			},
			shape: {
				status: 'in_places',
				label: 'A push tool that cannot',
				does: 'Agents push through a tool that fast-forwards the remote branch, or creates one only under an explicit flag, replaying a diverged local branch onto it first. It has no way to send a tag or a force.',
				gap: 'Only pushing goes through such a tool. Publishing and deploying have none, and git itself is still on the machine, where the recommended deny rule is guidance and not a boundary.',
				evidence: [
					"The repos tool's docs on [the push gateway](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#repos-push-the-gateway)",
					'The same docs on [the deny rule](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#agents-push-through-repos-push), which they call guidance and not a boundary'
				],
				inventories: ['actions']
			}
		}
	}
];

/** In the order the page shows them. */
export const moved_rules: Array<MovedRule> = [
	{
		was: 'Scan source for a delimiter with the cursor that skips comments and strings',
		became:
			'An audit in the gate that fails on any raw scan outside a reviewed list, each entry of which must still match a live site',
		to: ['tool'],
		source:
			"tsv's [raw-find scan audit](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#raw-find-scan-audit-scanaudit)"
	},
	{
		was: 'Add a crate to the CI list by hand when it gains a database suite',
		became: 'A test that holds the CI lists to the tree, since a missing entry left the job green',
		to: ['tool'],
		source: 'The Rust [testing rules](/skills/fuz-stack/references/rust-patterns#testing)'
	},
	{
		was: "Copy the workspace's whole lint table into a crate that must differ on one lint",
		became:
			'The release audit fails a copied table that has dropped a lint or changed a level, and gro and tsv each carry a test for the same',
		to: ['tool'],
		source: 'The Rust [lint rules](/skills/fuz-stack/references/rust-patterns#lints)'
	},
	{
		was: 'Look up the home directory one way',
		became:
			'One hardened function, and in fuz and fuz_forge a lint that refuses the standard one. A direct read of the variable is still only a rule',
		to: ['tool'],
		source:
			'The Rust rules on [system safety](/skills/fuz-stack/references/rust-patterns#system-safety)'
	},
	{
		was: "Keep each table's column list in step with its schema",
		became: 'A test that holds each list to the live schema, in both directions',
		to: ['tool'],
		source:
			'The database reference on [the drift guard](/skills/fuz-stack/references/db-patterns#the-drift-guard)'
	},
	{
		was: 'Keep test-only code out of a release build',
		became:
			'The test-only code is a crate of its own, and the release audit refuses it in a shipped binary',
		to: ['tool', 'shape'],
		source:
			'The Rust rule to [isolate by crate, not by feature](/skills/fuz-stack/references/rust-dependencies#isolate-by-crate-not-by-feature)'
	},
	{
		was: 'State a new mount flag in every test server config',
		became: 'Mount flags with no default, so the typecheck names any that a config leaves out',
		to: ['shape'],
		source:
			"fuz_app's [changelog entry](https://github.com/fuzdev/fuz_app/blob/main/CHANGELOG.md#01480) removing the defaults"
	}
];

/** Soonest first, by each row's soonest `runs`. */
export const oracle_comparisons: Array<OracleComparison> = [
	{
		project: 'tsv formatter',
		against: 'Prettier',
		kind: 'reference',
		how: "Fixtures hold Prettier's output with each difference documented, and a corpus diff fails on lost content or a new uncataloged difference",
		disciplines: [
			{
				discipline: 'pinned',
				does: 'One audit holds every place that names Prettier, its Svelte plugin or the parsers to a single exact version, and the options passed to Prettier to a single set.',
				source:
					'[pin agreement audit](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#canonical-pin-agreement-audit-pinsaudit)',
				probes: [{ kind: 'check_script', repo: 'tsv', has: 'npm run pins:audit' }]
			},
			{
				discipline: 'live',
				does: 'Fixture validation checks every recording against Prettier as it runs, and a fixture that claims Prettier never settles on an input, or rejects it, has that claim run too.',
				source:
					'[validation rules](https://github.com/fuzdev/tsv/blob/main/docs/fixture_overview.md#all-validation-rules)'
			},
			{
				discipline: 'sorted',
				does: 'A corpus file that differs is sorted by whether the catalog explains every part of the difference, some of it, or none.',
				source:
					'[classification](https://github.com/fuzdev/tsv/blob/main/docs/divergence_detector.md#classification)'
			},
			{
				discipline: 'cataloged',
				does: "The cases where Prettier's output is unstable, does not parse again, throws or changes meaning are listed, each held by a fixture.",
				source:
					'[Prettier bug index](https://github.com/fuzdev/tsv/blob/main/docs/conformance_prettier.md#prettier-bug-index)'
			}
		],
		runs: [
			{
				when: 'every_change',
				what: 'fixtures',
				probes: [
					{ kind: 'check_script', repo: 'tsv', has: 'npm run test &&' },
					{
						kind: 'file',
						repo: 'tsv',
						path: 'package.json',
						has: '"test": "cargo test --workspace &&'
					},
					{ kind: 'workflow', repo: 'tsv', file: 'check.yml', has: 'npm run check' },
					{
						kind: 'workflow',
						repo: 'tsv',
						file: 'check.yml',
						has: 'npm ci --prefix crates/tsv_debug/sidecar'
					}
				]
			},
			{
				when: 'release',
				what: 'corpus diff',
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'scripts/publish.ts',
						has: "['run', 'conformance:all']"
					},
					{
						kind: 'file',
						repo: 'tsv',
						path: 'benches/js/conformance.ts',
						has: 'run_corpus_compare_format'
					},
					{ kind: 'check_script', repo: 'tsv', lacks: 'conformance:all' },
					{ kind: 'workflow', repo: 'tsv', lacks: 'conformance:all' },
					{ kind: 'check_script', repo: 'tsv', lacks: 'corpus:compare' },
					{ kind: 'workflow', repo: 'tsv', lacks: 'corpus:compare' }
				]
			}
		],
		probes: [
			{ kind: 'file', repo: 'tsv', path: 'tests/fixtures_tests.rs', has: 'sidecar::check().await' }
		],
		source: '[CI workflow](https://github.com/fuzdev/tsv/blob/main/.github/workflows/check.yml)'
	},
	{
		project: 'tsv formatter',
		against: 'Itself',
		kind: 'law',
		how: 'Formatting twice gives the same result, on every fixture and across a real-code corpus',
		runs: [
			{
				when: 'every_change',
				what: 'fixtures',
				probes: [
					{ kind: 'check_script', repo: 'tsv', has: 'npm run test &&' },
					{
						kind: 'file',
						repo: 'tsv',
						path: 'crates/tsv_debug/src/fixtures/validation/mod.rs',
						has: 'validate_formatter_idempotent'
					}
				]
			},
			{
				when: 'release',
				what: 'corpus',
				probes: [
					{ kind: 'file', repo: 'tsv', path: 'scripts/publish.ts', has: "['run', 'audit:corpus']" },
					{ kind: 'check_script', repo: 'tsv', lacks: 'audit:corpus' },
					{ kind: 'workflow', repo: 'tsv', lacks: 'audit:corpus' }
				]
			}
		],
		source:
			'[corpus bundle](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#the-corpus-bundle-auditcorpus)'
	},
	{
		project: 'tsv formatter',
		against: 'Its input, reparsed',
		kind: 'law',
		how: 'Formatted output parses back to the same document as its source',
		runs: [
			{
				when: 'every_change',
				what: 'fixtures',
				probes: [{ kind: 'check_script', repo: 'tsv', has: 'npm run roundtrip:audit &&' }]
			},
			{
				when: 'release',
				what: 'corpus',
				probes: [
					{ kind: 'file', repo: 'tsv', path: 'scripts/publish.ts', has: "['run', 'audit:corpus']" },
					{
						kind: 'file',
						repo: 'tsv',
						path: 'benches/js/corpus_audit.ts',
						has: "'roundtrip_audit'"
					}
				]
			}
		],
		source:
			'[round-trip audit](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#formatreparse-round-trip-audit-roundtripaudit)'
	},
	{
		project: 'tsv formatter',
		against: 'Its input, rendered',
		kind: 'law',
		how: 'A Svelte component renders the same before and after formatting',
		runs: [
			{
				when: 'every_change',
				what: 'fixtures',
				probes: [
					{ kind: 'check_script', repo: 'tsv', has: 'npm run test &&' },
					{
						kind: 'file',
						repo: 'tsv',
						path: 'tests/fixtures_tests.rs',
						has: 'sidecar::check().await'
					},
					{
						kind: 'file',
						repo: 'tsv',
						path: 'crates/tsv_debug/src/fixtures/validation/errors.rs',
						has: 'RenderEquivalenceMismatch'
					}
				]
			},
			{
				when: 'release',
				what: 'corpus',
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'scripts/publish.ts',
						has: "['run', 'conformance:all']"
					},
					{
						kind: 'file',
						repo: 'tsv',
						path: 'benches/js/conformance.ts',
						has: "'render:audit (pinned checkouts)'"
					}
				]
			}
		],
		source:
			'[render audit](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#render-equivalence-audit-renderaudit)'
	},
	{
		project: 'tsv parser',
		against: "Svelte's parser, acorn-typescript and Svelte's CSS parser",
		kind: 'reference',
		how: "Fixtures hold the canonical parser's syntax tree, and a deep diff over real codebases classifies every difference against a catalog",
		disciplines: [
			{
				discipline: 'live',
				does: 'Fixture validation checks each recorded tree against the canonical parser as it runs, and a recording the parser no longer produces fails.',
				source:
					'[validation rules](https://github.com/fuzdev/tsv/blob/main/docs/fixture_overview.md#all-validation-rules)'
			}
		],
		runs: [
			{
				when: 'every_change',
				what: 'fixtures',
				probes: [
					{ kind: 'check_script', repo: 'tsv', has: 'npm run test &&' },
					{
						kind: 'workflow',
						repo: 'tsv',
						file: 'check.yml',
						has: 'npm ci --prefix crates/tsv_debug/sidecar'
					}
				]
			},
			{
				when: 'release',
				what: 'corpus diff',
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'scripts/publish.ts',
						has: "['run', 'conformance:all']"
					},
					{
						kind: 'file',
						repo: 'tsv',
						path: 'benches/js/conformance.ts',
						has: 'run_corpus_compare_parse'
					}
				]
			}
		],
		probes: [
			{ kind: 'file', repo: 'tsv', path: 'tests/fixtures_tests.rs', has: 'sidecar::check().await' }
		],
		source: '[fixture tests](https://github.com/fuzdev/tsv/blob/main/tests/fixtures_tests.rs)'
	},
	{
		project: 'tsv type stripping',
		against: "ts-blank-space, with Node's type stripping as a cross-check",
		kind: 'reference',
		how: "Fixtures hold ts-blank-space's output, a corpus diff runs against it, and a Node cross-check of the fixtures runs by hand",
		runs: [
			{
				when: 'every_change',
				what: 'fixtures',
				probes: [
					{ kind: 'check_script', repo: 'tsv', has: 'npm run test &&' },
					{ kind: 'file', repo: 'tsv', path: 'tests/strip_fixtures_tests.rs' }
				]
			},
			{
				when: 'release',
				what: 'corpus diff',
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'scripts/publish.ts',
						has: "['run', 'conformance:all']"
					},
					{
						kind: 'file',
						repo: 'tsv',
						path: 'package.json',
						has: 'npm run strip:corpus:run && npm run imports:corpus:run'
					}
				]
			},
			{
				when: 'on_demand',
				what: 'Node cross-check',
				probes: [
					{ kind: 'file', repo: 'tsv', path: 'package.json', has: '"strip:fixtures:oracle"' },
					{
						kind: 'file',
						repo: 'tsv',
						path: 'benches/js/strip_fixtures.ts',
						has: 'stripTypeScriptTypes'
					},
					{ kind: 'check_script', repo: 'tsv', lacks: 'strip:fixtures:oracle' },
					{ kind: 'workflow', repo: 'tsv', lacks: 'strip:fixtures:oracle' }
				]
			}
		],
		source:
			'[strip fixtures](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#strip-fixture-validation-stripfixturesvalidate)'
	},
	{
		project: 'tsv import scanner',
		against: "The canonical parsers' trees, and oxc-parser's module record",
		kind: 'reference',
		how: "Fixtures hold records read off the canonical parsers' trees, the recordings are checked against those parsers by hand, and the records must agree with oxc-parser's over a corpus",
		runs: [
			{
				when: 'every_change',
				what: 'fixtures',
				probes: [
					{ kind: 'check_script', repo: 'tsv', has: 'npm run test &&' },
					{ kind: 'file', repo: 'tsv', path: 'tests/imports_fixtures_tests.rs' },
					{ kind: 'file', repo: 'tsv', path: 'tests/imports_self_check_tests.rs' }
				]
			},
			{
				when: 'release',
				what: 'corpus',
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'scripts/publish.ts',
						has: "['run', 'conformance:all']"
					},
					{
						kind: 'file',
						repo: 'tsv',
						path: 'package.json',
						has: 'npm run strip:corpus:run && npm run imports:corpus:run'
					}
				]
			},
			{
				when: 'on_demand',
				what: 'recordings against the parsers',
				probes: [
					{ kind: 'file', repo: 'tsv', path: 'package.json', has: '"imports:fixtures:validate"' },
					{ kind: 'check_script', repo: 'tsv', lacks: 'imports:fixtures:validate' },
					{ kind: 'workflow', repo: 'tsv', lacks: 'imports:fixtures:validate' }
				]
			}
		],
		source:
			'[import differential](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#import-corpus-differential-importscorpus)'
	},
	{
		project: 'tsv Svelte compiler',
		against: "Svelte's compiler",
		kind: 'reference',
		how: "Fixtures hold the canonical reprint of what Svelte's compiler emits, and tsv's compiler must match it, comment positions aside. No shipped artifact links the compiler",
		runs: [
			{
				when: 'every_change',
				what: 'fixtures',
				probes: [
					{ kind: 'check_script', repo: 'tsv', has: 'npm run test &&' },
					{
						kind: 'file',
						repo: 'tsv',
						path: 'tests/compile_fixtures_tests.rs',
						has: 'compare_canonical'
					}
				]
			},
			{
				when: 'release',
				what: "the recordings, against Svelte's compiler as it runs",
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'scripts/publish.ts',
						has: "['run', 'conformance:all']"
					},
					{
						kind: 'file',
						repo: 'tsv',
						path: 'package.json',
						has: 'npm run compile:fixtures:validate &&'
					},
					{ kind: 'check_script', repo: 'tsv', lacks: 'compile:fixtures:validate' },
					{ kind: 'workflow', repo: 'tsv', lacks: 'compile:fixtures:validate' }
				]
			},
			{
				when: 'on_demand',
				what: 'corpus comparison and the validation-suite ratchet',
				probes: [
					{ kind: 'file', repo: 'tsv', path: 'package.json', has: '"compile:corpus:compare"' },
					{ kind: 'file', repo: 'tsv', path: 'package.json', has: '"compile:validation"' },
					{ kind: 'check_script', repo: 'tsv', lacks: 'compile:corpus:compare' },
					{ kind: 'workflow', repo: 'tsv', lacks: 'compile:corpus:compare' },
					{ kind: 'check_script', repo: 'tsv', lacks: 'compile:validation' },
					{ kind: 'workflow', repo: 'tsv', lacks: 'compile:validation' }
				]
			}
		],
		source:
			'[compile fixtures](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#compile-fixture-validation-compilefixturesvalidate)'
	},
	{
		project: 'fuz_forge server, TypeScript',
		against: 'Its Rust server',
		kind: 'twin',
		how: 'Both unit suites assert against shared case tables, shared suites run against each server over the wire, and a parity project runs both at once and compares their schemas, action manifests and answers',
		runs: [
			{
				when: 'every_change',
				what: 'shared case tables',
				probes: [
					{ kind: 'check_script', repo: 'fuz_forge', has: 'gro check' },
					{
						kind: 'file',
						repo: 'fuz_forge',
						path: 'src/test/fixtures/parity/parity_fixtures.meta.test.ts'
					},
					{
						kind: 'file',
						repo: 'fuz_forge',
						path: 'crates/fuz_forge_server/tests/parity_fixture_census.rs'
					},
					{
						kind: 'workflow',
						repo: 'fuz_forge',
						file: 'check.yml',
						has: 'cargo test --locked --workspace'
					},
					{ kind: 'workflow', repo: 'fuz_forge', file: 'check.yml', has: 'gro check' }
				]
			},
			{
				when: 'scheduled',
				what: 'suites against each server, then the parity project on PostgreSQL, nightly',
				probes: [
					{
						kind: 'workflow',
						repo: 'fuz_forge',
						file: 'cross-backend.yml',
						has: 'npm run test:cross'
					},
					{ kind: 'workflow', repo: 'fuz_forge', file: 'check.yml', lacks: 'test:cross' },
					{
						kind: 'file',
						repo: 'fuz_forge',
						path: 'package.json',
						has: '--project cross_backend_ts_node --project cross_backend_rust'
					},
					{ kind: 'file', repo: 'fuz_forge', path: 'package.json', has: '"test:cross:parity"' },
					{
						kind: 'file',
						repo: 'fuz_forge',
						path: 'vite.config.ts',
						has: "'cross_backend_parity'"
					},
					{
						kind: 'workflow',
						repo: 'fuz_forge',
						file: 'cross-backend.yml',
						has: 'npm run test:cross:parity'
					}
				]
			}
		],
		probes: [{ kind: 'file', repo: 'fuz_forge', path: 'src/test/fixtures/parity/load.ts' }],
		source:
			'[parity fixtures](https://github.com/fuzdev/fuz_forge/blob/main/src/test/CLAUDE.md#parity-fixtures-fixturesparity)'
	},
	{
		project: 'pglet',
		against: 'Postgres',
		kind: 'reference',
		how: 'SQL fixtures run through both, compared in the binary format against recorded Postgres results and in the text format live',
		disciplines: [
			{
				discipline: 'cataloged',
				does: 'Behaviors that differ from Postgres are listed in a table, the deliberate tradeoffs and the open gaps alike.',
				source:
					'[simplified behaviors](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md#simplified-behaviors-differ-from-postgres)'
			}
		],
		runs: [
			{
				when: 'every_change',
				probes: [
					{
						kind: 'file',
						repo: 'pglet',
						path: 'crates/xtask/src/gates.rs',
						has: 'Gate::new("test:fixtures"'
					},
					{
						kind: 'file',
						repo: 'pglet',
						path: 'package.json',
						has: 'pglet_tests --bin test_fixtures'
					},
					{ kind: 'workflow', repo: 'pglet', file: 'check.yml', has: 'test:fixtures' }
				]
			}
		],
		source:
			'[fixtures](https://github.com/fuzdev/pglet/blob/main/tests/README.md#fixtures-fixtures)'
	},
	{
		project: 'fuz_schema, Rust side',
		against: 'The TypeScript library',
		kind: 'twin',
		how: 'The TypeScript side generates fixtures and the Rust tests assert both evaluators against them, with differences declared',
		disciplines: [
			{
				discipline: 'cataloged',
				does: 'Each place the crate differs from parsing the JSON and checking it with the library is a flag a fixture case declares, and the Rust tests assert the declared behavior.',
				source:
					'[declared divergences](https://github.com/fuzdev/fuz_schema/blob/main/docs/rust.md#declared-divergences)'
			}
		],
		runs: [
			{
				when: 'every_change',
				probes: [
					{ kind: 'file', repo: 'fuz_schema', path: 'crates/fuz_schema/tests/fixtures.rs' },
					{ kind: 'file', repo: 'fuz_schema', path: 'src/test/json.fixtures.test.ts' },
					{ kind: 'workflow', repo: 'fuz_schema', file: 'check.yml', has: 'cargo test --workspace' }
				]
			}
		],
		source: '[fixtures](https://github.com/fuzdev/fuz_schema/blob/main/docs/rust.md#fixtures)'
	},
	{
		project: 'fuz_schema',
		against: 'Zod and Valibot',
		kind: 'reference',
		how: 'Where the two agree, it gives the same result or declares the difference',
		disciplines: [
			{
				discipline: 'sorted',
				does: "Each generated case is classified by the conformance tables and the differential's rules, as agreeing with both or as differing in a way a rule declares, among other classes.",
				source:
					'[the differential](https://github.com/fuzdev/fuz_schema/blob/main/docs/testing.md#the-differential)'
			},
			{
				discipline: 'cataloged',
				does: 'Where the two agree, a difference from them fails unless the conformance table declares it, and so does a declared difference that is no longer there.',
				source:
					'[declared differences](https://github.com/fuzdev/fuz_schema/blob/main/docs/design.md#behavior-that-differs-from-valibot-and-zod)'
			}
		],
		runs: [
			{
				when: 'every_change',
				probes: [
					{ kind: 'check_script', repo: 'fuz_schema', has: 'gro check' },
					{ kind: 'file', repo: 'fuz_schema', path: 'src/test/schema.differential.test.ts' },
					{ kind: 'workflow', repo: 'fuz_schema', file: 'check.yml', has: 'gro check' }
				]
			}
		],
		source:
			'[differential](https://github.com/fuzdev/fuz_schema/blob/main/docs/testing.md#the-differential)'
	},
	{
		project: 'mdz streaming parser',
		against: 'Its one-shot parser',
		kind: 'twin',
		how: 'Whole and chunked input must give the same tree, but for the divergence classes the test pins',
		runs: [
			{
				when: 'every_change',
				probes: [
					{ kind: 'check_script', repo: 'mdz', has: 'gro check' },
					{ kind: 'file', repo: 'mdz', path: 'src/test/mdz_parser_parity.test.ts' },
					{ kind: 'workflow', repo: 'mdz', has: 'gro check' }
				]
			}
		],
		source: '[architecture](https://github.com/fuzdev/mdz/blob/main/CLAUDE.md#architecture)'
	},
	{
		project: "gro's builtin modules",
		against: 'Their Node implementations',
		kind: 'twin',
		how: 'Each case runs on gro and must equal what the Node implementation printed for it, but for the differences the case names',
		runs: [
			{
				when: 'every_change',
				probes: [
					{
						kind: 'file',
						repo: 'gro',
						path: 'crates/gro_cli/tests/host/differential.rs',
						has: 'expected.json'
					},
					{ kind: 'file', repo: 'gro', path: 'crates/gro_cli/tests/fixtures/host/oracle.js' },
					{ kind: 'workflow', repo: 'gro', file: 'check.yml', has: 'cargo xtask check-rust' }
				]
			}
		],
		source:
			'[builtin modules](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#builtin-modules)'
	},
	{
		project: "gro's commands",
		against: 'The Node gro',
		kind: 'twin',
		how: 'Each case runs a command on gro and must equal what the Node gro printed, exit code and both streams, but for the differences the case declares',
		disciplines: [
			{
				discipline: 'cataloged',
				does: 'Each difference from the Node gro is a line of a list in the docs, a case names the ones it shows, and a declared difference that is gone fails the test.',
				source:
					'[differences from the Node gro](https://github.com/fuzdev/gro/blob/main/src/docs/task.md#differences-from-the-node-gro)'
			}
		],
		runs: [
			{
				when: 'every_change',
				probes: [
					{
						kind: 'file',
						repo: 'gro',
						path: 'crates/gro_cli/tests/verb_differential.rs',
						has: 'expected.json'
					},
					{
						kind: 'file',
						repo: 'gro',
						path: 'crates/gro_cli/tests/fixtures/verb_differential/oracle.js'
					},
					{
						kind: 'file',
						repo: 'gro',
						path: 'crates/xtask/src/snapshot.rs',
						has: '"verb_differential"'
					},
					{ kind: 'workflow', repo: 'gro', file: 'check.yml', has: 'cargo xtask check-rust' }
				]
			}
		],
		source:
			'[verb differential test](https://github.com/fuzdev/gro/blob/main/crates/gro_cli/tests/verb_differential.rs)'
	},
	{
		project: 'tsv formatter',
		against: 'Itself, on mutated input',
		kind: 'law',
		how: 'Seeded mutations of the fixtures go through parse, format and reparse, and a panic, a second pass that formats differently, or a lost node fails',
		runs: [
			{
				when: 'every_change',
				probes: [{ kind: 'check_script', repo: 'tsv', has: 'npm run fuzz:audit &&' }]
			}
		],
		source:
			'[fuzzer](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#seeded-mutational-fuzzer-fuzzaudit)'
	},
	{
		project: 'tsv location wire',
		against: 'The reconstruction its npm package ships',
		kind: 'twin',
		how: 'The two implementations of one definition of line and column must agree on every fixture',
		runs: [
			{
				when: 'every_change',
				probes: [{ kind: 'check_script', repo: 'tsv', has: 'npm run check:loc' }]
			}
		],
		source:
			'[loc cross-grade](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#loc-cross-grade-checkloc)'
	},
	{
		project: 'tsv ignore matcher',
		against: 'git check-ignore',
		kind: 'reference',
		how: 'Nested ignore files are built in a throwaway repo, and the matcher must agree with git on every candidate path',
		runs: [
			{
				when: 'every_change',
				probes: [
					{ kind: 'check_script', repo: 'tsv', has: 'npm run test &&' },
					{
						kind: 'file',
						repo: 'tsv',
						path: 'crates/tsv_ignore/tests/git_oracle.rs',
						has: 'check-ignore'
					},
					{ kind: 'workflow', repo: 'tsv', file: 'check.yml', has: 'npm run check' }
				]
			}
		],
		source:
			'[git oracle test](https://github.com/fuzdev/tsv/blob/main/crates/tsv_ignore/tests/git_oracle.rs)'
	},
	{
		project: "gro's module resolver",
		against: "Node's resolution",
		kind: 'reference',
		how: 'Node resolves each case to a committed expectation, and the Rust resolver must match it unless the case declares a departure',
		disciplines: [
			{
				discipline: 'cataloged',
				does: 'A case where the resolver departs from Node by design declares why and what the resolver does instead.',
				source:
					'[departures from Node](https://github.com/fuzdev/gro/blob/main/src/docs/resolver.md#departures-from-node)'
			}
		],
		runs: [
			{
				when: 'every_change',
				probes: [
					{
						kind: 'file',
						repo: 'gro',
						path: 'crates/gro_runtime/src/resolver/tests/node_differential.rs'
					},
					{
						kind: 'file',
						repo: 'gro',
						path: 'crates/gro_runtime/tests/fixtures/resolution/expected.json'
					},
					{ kind: 'file', repo: 'gro', path: 'src/test/resolution_differential.test.ts' },
					{ kind: 'workflow', repo: 'gro', file: 'check.yml', has: 'cargo xtask check-rust' }
				]
			}
		],
		source:
			'[departures from Node](https://github.com/fuzdev/gro/blob/main/src/docs/resolver.md#departures-from-node)'
	},
	{
		project: "fuz's reader of npm versions and ranges",
		against: 'The semver and npm-package-arg that npm bundles',
		kind: 'reference',
		how: "A committed table records what npm's own code says of each version, range and dependency spec, the Rust tests hold the reader to the table, and CI makes the table again under a pinned npm and fails on a difference",
		runs: [
			{
				when: 'every_change',
				what: 'the reader against the table',
				probes: [
					{ kind: 'file', repo: 'fuz', path: 'crates/fuz_npm/tests/semver_diff.rs' },
					{ kind: 'file', repo: 'fuz', path: 'crates/fuz_npm/tests/semver/expected.json' },
					{
						kind: 'workflow',
						repo: 'fuz',
						file: 'check.yml',
						has: 'cargo test --locked --workspace'
					}
				]
			},
			{
				when: 'ci',
				what: 'the table against npm',
				probes: [
					{
						kind: 'workflow',
						repo: 'fuz',
						file: 'check.yml',
						has: 'node scripts/semver-diff/gen.mjs'
					},
					{
						kind: 'workflow',
						repo: 'fuz',
						file: 'check.yml',
						has: 'git diff --exit-code -- crates/fuz_npm/tests/semver/'
					}
				]
			}
		],
		source:
			'[what is compared](https://github.com/fuzdev/fuz/blob/main/scripts/semver-diff/README.md#what-is-compared)'
	},
	{
		project: 'tsv WebAssembly build',
		against: 'tsv native build',
		kind: 'build',
		how: 'Both engines must return the same bytes, exit code and error output',
		runs: [
			{
				when: 'ci',
				probes: [
					{ kind: 'workflow', repo: 'tsv', file: 'check.yml', has: 'npm run engines:audit' },
					{ kind: 'check_script', repo: 'tsv', lacks: 'engines:audit' }
				]
			}
		],
		probes: [{ kind: 'file', repo: 'tsv', path: 'scripts/engine_parity.ts' }],
		source:
			'[engine parity](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#engine-parity-audit-enginesaudit)'
	},
	{
		project: 'fuz_app backend on Node',
		against: 'The same backend on Bun',
		kind: 'build',
		how: 'Every conformance case is sent to both and the answers compared',
		runs: [
			{
				when: 'ci',
				what: 'on the Bun version the job pins',
				probes: [
					{
						kind: 'workflow',
						repo: 'fuz_app',
						file: 'check.yml',
						has: 'npm run test:cross:ts-differential'
					},
					{
						kind: 'file',
						repo: 'fuz_app',
						path: 'package.json',
						has: 'cross_backend_ts_differential'
					}
				]
			},
			{
				when: 'scheduled',
				what: 'on the latest Bun, weekly',
				probes: [
					{
						kind: 'workflow',
						repo: 'fuz_app',
						file: 'cross-canary.yml',
						has: 'cross_backend_ts_differential'
					}
				]
			}
		],
		source:
			'[cross-backend tests](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend)'
	},
	{
		project: "fuz's package installer",
		against: 'npm',
		kind: 'reference',
		how: 'From one lockfile, what it installs must be a superset of what npm installs, with matching links',
		runs: [
			{
				when: 'ci',
				what: 'on glibc',
				probes: [
					{
						kind: 'workflow',
						repo: 'fuz',
						file: 'check.yml',
						has: 'scripts/fuzi-gate.sh --glibc-only'
					},
					{ kind: 'file', repo: 'fuz', path: 'scripts/fuzi-gate.sh' }
				]
			},
			{
				when: 'on_demand',
				what: 'on musl, in a container',
				probes: [
					{ kind: 'file', repo: 'fuz', path: 'scripts/fuzi-gate/Dockerfile.musl' },
					{ kind: 'workflow', repo: 'fuz', lacks: 'musl' }
				]
			}
		],
		source:
			'[installer gate](https://github.com/fuzdev/fuz/blob/main/scripts/fuzi-gate/README.md#what-it-asserts-per-fixture-both-libcs)'
	},
	{
		project: "gro's release binary",
		against: 'The same commit built at another path',
		kind: 'build',
		how: 'Two release builds of one commit must be the same, byte for byte',
		runs: [
			{
				when: 'ci',
				probes: [
					{
						kind: 'workflow',
						repo: 'gro',
						file: 'check.yml',
						has: 'cargo xtask check-reproducible'
					},
					{ kind: 'file', repo: 'gro', path: 'CLAUDE.md', has: '`check` leaves it to CI' }
				]
			}
		],
		source:
			'[reproducible builds](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#reproducible-builds)'
	},
	{
		project: 'fuz_app backend, TypeScript',
		against: 'The fuz spine crates, Rust',
		kind: 'twin',
		how: 'Shared suites run against each over HTTP, WebSocket and SSE, and a parity project runs both at once and compares their schemas, action manifests and conformance answers',
		runs: [
			{
				when: 'scheduled',
				what: "nightly, in fuz's CI",
				probes: [
					{
						kind: 'workflow',
						repo: 'fuz',
						file: 'cross-contract.yml',
						has: 'npm run test:cross:rust-spine-stub'
					},
					{
						kind: 'workflow',
						repo: 'fuz',
						file: 'cross-contract.yml',
						has: 'npm run test:cross:parity'
					},
					{ kind: 'workflow', repo: 'fuz', file: 'check.yml', lacks: 'test:cross' },
					{ kind: 'workflow', repo: 'fuz_app', lacks: 'test:cross:rust-spine-stub' },
					{ kind: 'workflow', repo: 'fuz_app', lacks: 'test:cross:parity' }
				]
			},
			{
				when: 'on_demand',
				what: 'one database swapped between the two, and both live on it',
				probes: [
					{ kind: 'file', repo: 'fuz_app', path: 'package.json', has: '"test:cross:swap"' },
					{ kind: 'file', repo: 'fuz_app', path: 'package.json', has: '"test:cross:both-live"' },
					{ kind: 'workflow', repo: 'fuz_app', lacks: 'test:cross:swap' },
					{ kind: 'workflow', repo: 'fuz', lacks: 'test:cross:swap' },
					{ kind: 'workflow', repo: 'fuz_app', lacks: 'test:cross:both-live' },
					{ kind: 'workflow', repo: 'fuz', lacks: 'test:cross:both-live' }
				]
			}
		],
		probes: [{ kind: 'file', repo: 'fuz_app', path: 'src/test/cross_backend/run_cross.ts' }],
		source:
			'[cross-backend tests](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend)'
	},
	{
		project: 'cord server',
		against: "fuz_app's shared cross-backend suites",
		kind: 'suite',
		how: 'The suites that fuz_app ships run against the cord server over HTTP and WebSocket',
		runs: [
			{
				when: 'scheduled',
				what: 'nightly',
				probes: [
					{ kind: 'workflow', repo: 'cord', file: 'cross-backend.yml', has: 'npm run test:cross' },
					{ kind: 'workflow', repo: 'cord', file: 'check.yml', lacks: 'test:cross' },
					{ kind: 'file', repo: 'cord', path: 'package.json', has: '"test:cross"' }
				]
			}
		],
		source: '[testing](https://github.com/fuzdev/cord/blob/main/CLAUDE.md#testing)'
	},
	{
		project: 'tsv parser',
		against: "The test suites of Svelte's compiler and acorn-typescript",
		kind: 'suite',
		how: 'Accept and reject verdicts must match, and differences in tree shape are reported without failing',
		runs: [
			{
				when: 'release',
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'scripts/publish.ts',
						has: "['run', 'conformance:all']"
					},
					{
						kind: 'file',
						repo: 'tsv',
						path: 'benches/js/conformance.ts',
						has: 'SVELTE_FIXTURES_GATE'
					},
					{ kind: 'file', repo: 'tsv', path: 'benches/js/conformance.ts', has: 'TS_FIXTURES_GATE' }
				]
			}
		],
		source:
			'[suite conformance](https://github.com/fuzdev/tsv/blob/main/benches/js/CLAUDE.md#conformancesvelte-fixtures)'
	},
	{
		project: 'tsv TypeScript parser',
		against: "The TypeScript compiler's recorded baselines",
		kind: 'suite',
		how: "The compiler's baselines over its own test cases decide which programs are valid, and a rejection outside the ledger fails",
		disciplines: [
			{
				discipline: 'scoped',
				does: 'The `.tsx` cases are skipped and counted, since JSX is outside what tsv parses.',
				source: '[scope](https://github.com/fuzdev/tsv/blob/main/docs/conformance_tsc.md#scope)'
			},
			{
				discipline: 'sorted',
				does: 'A program the compiler accepts and tsv rejects is either a sanction kept on purpose or a known gap to fix, and a ledger entry that matches nothing fails the gate.',
				source:
					'[the ledgers](https://github.com/fuzdev/tsv/blob/main/docs/conformance_tsc.md#the-ledgers)'
			}
		],
		runs: [
			{
				when: 'release',
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'scripts/publish.ts',
						has: "['run', 'conformance:all']"
					},
					{
						kind: 'file',
						repo: 'tsv',
						path: 'benches/js/conformance.ts',
						has: 'run_ts_repo_compare'
					}
				]
			}
		],
		source:
			'[the oracle](https://github.com/fuzdev/tsv/blob/main/docs/conformance_tsc.md#the-oracle)'
	},
	{
		project: 'tsv parser',
		against: 'test262',
		kind: 'suite',
		how: 'The programs that should parse must parse, held to a pinned count, and wrongly accepted programs are reported without failing',
		disciplines: [
			{
				discipline: 'scoped',
				does: 'Tests that need execution or module resolution are skipped, and so are the Annex B tests for web browsers, which tsv declares outside its scope.',
				source:
					'[what is skipped](https://github.com/fuzdev/tsv/blob/main/docs/conformance_test262.md#what-we-skip)'
			}
		],
		runs: [
			{
				when: 'release',
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'scripts/publish.ts',
						has: "['run', 'conformance:all']"
					},
					{
						kind: 'file',
						repo: 'tsv',
						path: 'package.json',
						has: '"conformance:all": "npm run conformance:test262'
					}
				]
			}
		],
		source:
			'[current results](https://github.com/fuzdev/tsv/blob/main/docs/conformance_test262.md#current-results)'
	},
	{
		project: 'blake3 WebAssembly builds',
		against: "The native blake3 crate's test vectors",
		kind: 'reference',
		how: 'Each build must reproduce test vectors generated from the native crate',
		runs: [
			{
				when: 'release',
				what: 'the two published builds, in the publish steps',
				probes: [
					{ kind: 'file', repo: 'blake3', path: 'scripts/lib/release.ts', has: "'test:wasm'" },
					{ kind: 'file', repo: 'blake3', path: 'scripts/lib/release.ts', has: "'test:wasm:small'" }
				]
			},
			{
				when: 'on_demand',
				what: 'by hand, the only run of the WASI component',
				probes: [
					{ kind: 'file', repo: 'blake3', path: 'package.json', has: '"test:wasm"' },
					{ kind: 'file', repo: 'blake3', path: 'package.json', has: '"test:component"' },
					{ kind: 'check_script', repo: 'blake3', lacks: 'test:wasm' },
					{ kind: 'check_script', repo: 'blake3', lacks: 'npm run test &&' },
					{ kind: 'check_script', repo: 'blake3', lacks: 'test_wasm.ts' }
				]
			}
		],
		probes: [
			{ kind: 'file', repo: 'blake3', path: 'scripts/test_wasm.ts', has: 'test_vectors.json' }
		],
		source: '[test vectors](https://github.com/fuzdev/blake3/blob/main/CLAUDE.md#test-vectors)'
	},
	{
		project: 'zzz server',
		against: "fuz_app's shared cross-backend suites",
		kind: 'suite',
		how: 'The suites that fuz_app ships run against the zzz server',
		runs: [
			{
				when: 'on_demand',
				probes: [
					{ kind: 'file', repo: 'zzz', path: 'package.json', has: '"test:cross"' },
					{
						kind: 'file',
						repo: 'zzz',
						path: 'src/test/cross_backend/spine_suites.cross.test.ts',
						has: 'describe_spine_cross_suites'
					},
					{ kind: 'workflow', repo: 'zzz', lacks: 'test:cross' }
				]
			}
		],
		source:
			'[development stage](https://github.com/fuzdev/zzz/blob/main/CLAUDE.md#development-stage)'
	},
	{
		project: "fuz's package resolver",
		against: 'npm',
		kind: 'reference',
		how: 'Each project is resolved by both over one frozen snapshot of registry metadata, and every difference between the two graphs must be a named, intended one',
		runs: [
			{
				when: 'on_demand',
				probes: [
					{ kind: 'file', repo: 'fuz', path: 'scripts/fuzi-resolve-gate/run.mjs' },
					{ kind: 'workflow', repo: 'fuz', lacks: 'fuzi-resolve-gate' }
				]
			}
		],
		source:
			'[resolution gate](https://github.com/fuzdev/fuz/blob/main/scripts/fuzi-resolve-gate/README.md#fuzi-resolution-gate)'
	},
	{
		project: 'tsv typechecker',
		against: "The recorded error baselines of TypeScript's Go port",
		kind: 'suite',
		how: "The checker's diagnostics over the compiler's test corpus are held to the baselines, for the cases that expect none and for the diagnostic families built so far: an extra diagnostic fails, and a missing one is classified by cause. The checker is experimental, and no shipped artifact links it",
		runs: [
			{
				when: 'on_demand',
				probes: [
					{ kind: 'file', repo: 'tsv', path: 'package.json', has: '"conformance:tsc-check"' },
					{ kind: 'check_script', repo: 'tsv', lacks: 'conformance:tsc-' },
					{ kind: 'workflow', repo: 'tsv', lacks: 'conformance:tsc-' }
				]
			}
		],
		source:
			'[gating status](https://github.com/fuzdev/tsv/blob/main/docs/typechecker.md#gating-status)'
	},
	{
		project: 'zap, working tree',
		against: 'zap, previous main build',
		kind: 'previous',
		how: 'Both binaries run against identical virtual machines and must report the same, which shows equivalence and not correctness',
		disciplines: [
			{
				discipline: 'sorted',
				does: 'Each scenario reports that it passed, diverged or errored, and an error is not read as a verdict.',
				source:
					'[reading the output](https://github.com/fuzdev/zap/blob/main/docs/differential.md#reading-the-output)'
			},
			{
				discipline: 'cataloged',
				does: 'A change of behavior made on purpose is an entry that names the exact lines that differ and the reason, and it matches only the run it names.',
				source:
					'[intended divergences](https://github.com/fuzdev/zap/blob/main/docs/differential.md#intended-divergences)'
			}
		],
		runs: [
			{
				when: 'on_demand',
				probes: [
					{ kind: 'file', repo: 'zap', path: 'crates/xtask/src/differential/mod.rs' },
					{ kind: 'file', repo: 'zap', path: 'crates/xtask/src/main.rs', has: 'differential' },
					{ kind: 'workflow', repo: 'zap', lacks: 'differential' }
				]
			}
		],
		source:
			'[differential harness](https://github.com/fuzdev/zap/blob/main/docs/differential.md#the-differential-harness)'
	}
];

/** In the order the page shows them. */
export const kept_actions: Array<KeptAction> = [
	{
		action: 'Force-push or rewrite the main branch',
		held_by: ['tool', 'deny'],
		how: 'The push tool only fast-forwards, and the agent settings its docs recommend deny a raw push',
		source:
			'[push gateway](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#repos-push-the-gateway)'
	},
	{
		action: 'Push a tag, which starts a release in CI for tsv and gro',
		held_by: ['tool', 'deny', 'default'],
		how: 'The push tool never sends a tag, and the agent settings its docs recommend deny a raw push. The release script of tsv pushes its own tag, and changes nothing without an explicit flag',
		source:
			'[push gateway](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#repos-push-the-gateway)'
	},
	{
		action: 'Create a remote branch',
		held_by: ['tool', 'deny'],
		how: "The push tool refuses to create one from an agent's shell, and the agent settings its docs recommend deny a raw push",
		source:
			'[new branches](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#--new-branch)'
	},
	{
		action: 'Publish a package',
		held_by: ['default', 'rule'],
		how: 'The release scripts of tsv, pglet and blake3 change nothing without an explicit flag, which a session could pass. The publish task of gro, the release task of fuz_forge and the xtask publish of fuz have no such default',
		source: '[release task](https://github.com/fuzdev/tsv/blob/main/docs/tasks.md#release)'
	},
	{
		action: 'Deploy a site or a server',
		held_by: ['default', 'rule'],
		how: 'The deploy task of gro, which deploys a site, has no dry default. A server deploy through zap changes nothing without an explicit flag and runs only a plan it has already previewed, which a session can do itself, so there the written rule is what holds',
		source:
			'[reviewed plans](https://github.com/fuzdev/zap/blob/main/docs/concepts.md#a-wetrun-executes-only-the-plan-you-reviewed)'
	},
	{
		action: 'Delete files or data',
		held_by: ['default', 'rule'],
		how: "No rule names deletion. In the stack's own Rust tools a new command that is hard to undo is a dry run until it is given an explicit flag",
		source: '[Rust rules](/skills/fuz-stack#rust-crates)'
	},
	{
		action: 'Change a version or a changelog',
		held_by: ['rule'],
		how: 'Only a written rule: no gate detects the change',
		source: '[shared rules](/skills/fuz-stack#shared-rules)'
	},
	{
		action: 'Add or upgrade a dependency',
		held_by: ['rule'],
		how: 'Only a written rule, with an allowlist to choose from. fuz_schema has a test that fails on any runtime dependency of its own',
		source: '[shared rules](/skills/fuz-stack#shared-rules)'
	},
	{
		action: 'Create a package or a crate',
		held_by: ['rule'],
		how: 'Only a written rule: the release audit checks the crate graph, not new members, and tsv asks only that a new crate declare whether it publishes',
		source: '[shared rules](/skills/fuz-stack#shared-rules)'
	}
];

/** Soonest `runs` first. */
export const gates: Array<Gate> = [
	{
		gate: 'Types, tests, format and the install',
		catches:
			'Type errors, regressions, style drift, and an install that no longer matches the lockfile',
		runs: 'every_change',
		where:
			"The repos whose check script runs gro's check. pglet's reaches it through a script of its own, for its TypeScript",
		where_class: 'check_gro',
		probes: [
			{ kind: 'check_script', repo: 'pglet', has: 'npm run check:ts' },
			{ kind: 'file', repo: 'pglet', path: 'package.json', has: '"check:ts": "gro check' }
		],
		source: '[check task](https://github.com/fuzdev/gro/blob/main/src/lib/check.task.ts)'
	},
	{
		gate: 'Drift in generated files and the exports map',
		catches:
			'A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files',
		runs: 'every_change',
		where:
			"The repos whose check script runs gro's check. pglet's reaches it through a script of its own, for its TypeScript",
		where_class: 'check_gro',
		probes: [
			{ kind: 'check_script', repo: 'pglet', has: 'npm run check:ts' },
			{ kind: 'file', repo: 'pglet', path: 'package.json', has: '"check:ts": "gro check' },
			{
				kind: 'file',
				repo: 'gro',
				path: 'src/lib/check.task.ts',
				has: "invoke_task('gen', { check: true })"
			},
			{
				kind: 'file',
				repo: 'gro',
				path: 'src/lib/check.task.ts',
				has: 'package_json_sync(fs_paths, map_package_json, false)'
			}
		],
		source: '[check task](https://github.com/fuzdev/gro/blob/main/src/lib/check.task.ts)'
	},
	{
		gate: 'Format, lints as errors, tests and doc links',
		catches: 'Lint and test failures and broken doc links',
		runs: 'every_change',
		where:
			'The repos with a Cargo workspace, less the CI gaps listed under the gates table, and less zervo, whose lints only warn and which checks no doc links',
		where_class: 'cargo',
		probes: [{ kind: 'file', repo: 'zervo', path: 'Cargo.toml', has: 'all = { level = "warn"' }],
		source: '[Rust gate](/skills/fuz-stack/references/rust-patterns#the-gate)'
	},
	{
		gate: 'Release audit',
		catches:
			'A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted',
		runs: 'every_change',
		where:
			'fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone',
		probes: [
			{ kind: 'workflow', repo: 'fuz', has: 'cargo xtask check-release' },
			{ kind: 'file', repo: 'fuz', path: 'CLAUDE.md', has: 'cargo xtask check-release' },
			{ kind: 'workflow', repo: 'fuz_forge', has: 'cargo xtask check-release' },
			{ kind: 'file', repo: 'fuz_forge', path: 'CLAUDE.md', has: 'cargo xtask check-release' },
			{ kind: 'workflow', repo: 'zap', has: 'cargo xtask check-release' },
			{ kind: 'file', repo: 'zap', path: 'CLAUDE.md', has: 'cargo xtask check-release' },
			{ kind: 'workflow', repo: 'zzz', has: 'cargo xtask check-release' },
			{ kind: 'file', repo: 'zzz', path: 'CLAUDE.md', has: 'cargo xtask check-release' },
			{ kind: 'workflow', repo: 'cord', has: 'cargo xtask check-release' },
			{ kind: 'file', repo: 'cord', path: 'CLAUDE.md', has: 'cargo xtask check-release' },
			{ kind: 'check_script', repo: 'pglet', has: 'npm run check:release' },
			{ kind: 'workflow', repo: 'pglet', has: 'npm run check' },
			{
				kind: 'file',
				repo: 'pglet',
				path: 'crates/xtask/src/release.rs',
				has: 'FORBIDDEN_CRATES: &[&str] = &["pglet_testing"]'
			}
		],
		source: '[release audit](/skills/fuz-stack/references/rust-spine#check-release)'
	},
	{
		gate: 'Pinned pass counts',
		catches: 'Conformance coverage that quietly shrinks or shifts',
		runs: 'every_change',
		where: "pglet, and tsv's fixture validation",
		probes: [
			{ kind: 'workflow', repo: 'pglet', has: 'cargo xtask gates --check' },
			{ kind: 'file', repo: 'pglet', path: 'tests/gates_baseline.txt', has: 'fixtures.passed' },
			{ kind: 'check_script', repo: 'tsv', has: 'npm run test &&' },
			{ kind: 'workflow', repo: 'tsv', has: 'npm run check' },
			{ kind: 'file', repo: 'tsv', path: 'tests/fixtures_tests.rs', has: 'FIXTURES_MIN' }
		],
		source:
			'[pinned counts](https://github.com/fuzdev/tsv/blob/main/docs/gate_counts.md#pinned-gate-counts)'
	},
	{
		gate: 'Required programs and suites',
		catches:
			'A suite that passes by skipping: a program a test needs is missing, a database suite is left off the CI list, or a test file is in no test binary',
		runs: 'every_change',
		where:
			'zap and fuz for programs, and the release audit for the lists and files of fuz, fuz_forge, cord and zzz',
		probes: [
			{ kind: 'workflow', repo: 'zap', has: 'cargo test' },
			{
				kind: 'file',
				repo: 'zap',
				path: 'crates/zap/tests/required_programs.rs',
				has: 'the_programs_the_gated_tests_run_are_installed'
			},
			{ kind: 'workflow', repo: 'fuz', has: 'cargo test' },
			{
				kind: 'file',
				repo: 'fuz',
				path: 'crates/fuz/tests/required_programs.rs',
				has: 'the_mkfifo_the_fifo_tests_run_is_installed'
			},
			{
				kind: 'file',
				repo: 'fuz',
				path: 'crates/xtask/tests/db_suite_lists.rs',
				has: '.github/workflows/check.yml'
			},
			{
				kind: 'file',
				repo: 'fuz',
				path: 'crates/fuz_audit/src/test_targets.rs',
				has: '.github/workflows/check.yml'
			},
			{ kind: 'workflow', repo: 'fuz_forge', has: 'cargo xtask check-release' },
			{ kind: 'workflow', repo: 'cord', has: 'cargo xtask check-release' },
			{ kind: 'workflow', repo: 'zzz', has: 'cargo xtask check-release' }
		],
		source: '[testing rules](/skills/fuz-stack/references/rust-patterns#testing)'
	},
	{
		gate: 'Links and anchors in Markdown',
		catches: 'A dead relative link or anchor in any Markdown file of the repo',
		runs: 'every_change',
		where: 'tsv',
		probes: [
			{ kind: 'check_script', repo: 'tsv', has: 'npm run conformance:audit' },
			{ kind: 'workflow', repo: 'tsv', has: 'npm run check' }
		],
		source:
			'[conformance audit](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#conformance-audit-conformanceaudit)'
	},
	{
		gate: 'Size limits in the gate set',
		catches:
			'A WebAssembly build, raw or gzipped, that has grown past the margin over its recorded baseline or past its hard cap',
		runs: 'every_change',
		where: 'pglet',
		probes: [
			{ kind: 'file', repo: 'pglet', path: 'crates/xtask/src/gates.rs', has: 'size:check' },
			{ kind: 'workflow', repo: 'pglet', has: 'npm run size:check' }
		],
		source: '[gate runner](https://github.com/fuzdev/pglet/blob/main/CLAUDE.md#the-gate-runner)'
	},
	{
		gate: 'A budget for the startup snapshot',
		catches: 'A startup snapshot that has grown past its committed budget',
		runs: 'every_change',
		where: 'gro',
		probes: [
			{ kind: 'workflow', repo: 'gro', has: 'cargo xtask check-rust' },
			{
				kind: 'file',
				repo: 'gro',
				path: 'crates/xtask/src/snapshot.rs',
				has: 'suites/baseline/suite.json'
			},
			{
				kind: 'file',
				repo: 'gro',
				path: 'crates/gro_bench/suites/baseline/suite.json',
				has: '"snapshot_bytes"'
			}
		],
		source:
			'[baseline suite](https://github.com/fuzdev/gro/blob/main/crates/gro_bench/suites/baseline/suite.json)'
	},
	{
		gate: 'Build',
		catches: 'A broken build',
		runs: 'ci',
		where: "The repos whose CI runs gro's check with its build flag",
		where_class: 'ci_gro_build',
		source: '[check task](https://github.com/fuzdev/gro/blob/main/src/lib/check.task.ts)'
	},
	{
		gate: 'Lints',
		catches: 'Lint errors',
		runs: 'ci',
		where:
			"The repos whose CI runs gro's check with its lint flag. The flag lints where the repo declares the linter and fails on a lint config without it. gro's publish task passes it too, and the local gate leaves lints to CI",
		where_class: 'ci_gro_lint',
		probes: [
			{
				kind: 'file',
				repo: 'gro',
				path: 'src/lib/internal/publish_task_run.ts',
				has: "invoke_task('check', { workspace: true, lint: true })"
			}
		],
		source: '[check task](https://github.com/fuzdev/gro/blob/main/src/lib/check.task.ts)'
	},
	{
		gate: 'A clean tree after the run, and no TODO docs at the root',
		catches: 'Uncommitted output and a TODO Markdown file at the repo root',
		runs: 'ci',
		where:
			"The repos whose CI runs gro's check with its workspace flag. The flag checks the tree, and the TODO check runs on any CI run of the check",
		where_class: 'ci_gro_workspace',
		probes: [
			{ kind: 'file', repo: 'gro', path: 'src/lib/check.task.ts', has: "env.get('CI') === 'true'" }
		],
		source: '[check task](https://github.com/fuzdev/gro/blob/main/src/lib/check.task.ts)'
	},
	{
		gate: 'Size limits in CI',
		catches:
			'A WebAssembly bundle, native addon or native CLI of tsv outside its committed size band, and a WebAssembly build of fuz_schema over its committed ceiling',
		runs: 'ci',
		where: 'tsv and fuz_schema',
		probes: [
			{ kind: 'workflow', repo: 'tsv', has: 'npm run validate:artifacts' },
			{ kind: 'workflow', repo: 'tsv', has: 'npm run validate:napi' },
			{ kind: 'workflow', repo: 'fuz_schema', has: 'wasm_size_ceiling.txt' }
		],
		source:
			'[artifact validation](https://github.com/fuzdev/tsv/blob/main/docs/tasks.md#validateartifacts)'
	},
	{
		gate: 'Mutation gate',
		catches: 'A test that passes whether or not the code is right',
		runs: 'ci',
		where: "fuz's install script",
		probes: [{ kind: 'workflow', repo: 'fuz', has: 'scripts/install-test-mutants.sh' }],
		source:
			'[mutation gate](https://github.com/fuzdev/fuz/blob/main/scripts/install-test/README.md#mutation-gate)'
	},
	{
		gate: 'Kept faults, each planted in turn',
		catches:
			'A test that still passes with a kept fault planted. Each fault names the test that must fail with it',
		runs: 'ci',
		where: 'gro',
		probes: [
			{ kind: 'workflow', repo: 'gro', file: 'check.yml', has: 'cargo xtask faults' },
			{ kind: 'file', repo: 'gro', path: 'crates/gro_cli/tests/escape/faults.json' },
			{ kind: 'file', repo: 'gro', path: 'crates/CLAUDE.md', has: "so its gate is CI's" }
		],
		source: '[tests](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#tests)'
	},
	{
		gate: 'Fault replay',
		catches:
			'A cell test that no longer catches the mistake it is recorded as catching, planted in a cell rule',
		runs: 'ci',
		where: 'fuz_app',
		probes: [
			{
				kind: 'workflow',
				repo: 'fuz_app',
				file: 'cell-faults.yml',
				has: 'test:faults -- --replay'
			},
			{ kind: 'file', repo: 'fuz_app', path: 'src/test/auth/cell_faults_replay.ts' },
			{ kind: 'check_script', repo: 'fuz_app', lacks: 'test:faults' }
		],
		source:
			'[cell fault list](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cell-fault-list-authcell_faultsts)'
	},
	{
		gate: 'A snapshot that reproduces from its pins',
		catches:
			'A committed collection that differs by any byte from its upstream at the pinned commit, a lock entry that differs, or a license that does not read as the manifest declares it',
		runs: 'ci',
		where: 'corpora',
		probes: [
			{ kind: 'workflow', repo: 'corpora', has: 'npm run materialize:check' },
			{ kind: 'check_script', repo: 'corpora', lacks: 'materialize' }
		],
		source: '[CI workflow](https://github.com/fuzdev/corpora/blob/main/.github/workflows/check.yml)'
	},
	{
		gate: 'Conformance against committed ledgers',
		catches: 'A parser or formatter difference that no ledger records',
		runs: 'release',
		where: 'tsv, whose publish script skips it and the corpus audit under its no-check flag',
		probes: [
			{ kind: 'file', repo: 'tsv', path: 'scripts/publish.ts', has: "['run', 'conformance:all']" },
			{
				kind: 'file',
				repo: 'tsv',
				path: 'scripts/publish.ts',
				has: 'the Step 3b conformance gates, AND the'
			},
			{ kind: 'file', repo: 'tsv', path: 'package.json', has: '"conformance:all"' },
			{ kind: 'check_script', repo: 'tsv', lacks: 'conformance:all' },
			{ kind: 'workflow', repo: 'tsv', lacks: 'conformance:all' },
			{ kind: 'check_script', repo: 'tsv', lacks: 'corpus:compare' },
			{ kind: 'workflow', repo: 'tsv', lacks: 'corpus:compare' }
		],
		source: '[audits](https://github.com/fuzdev/tsv/blob/main/docs/audits.md#overview)'
	},
	{
		gate: 'Mutation run',
		catches: 'A test that passes whether or not the code is right',
		runs: 'on_demand',
		where: 'fuz_schema',
		probes: [
			{ kind: 'file', repo: 'fuz_schema', path: 'package.json', has: '"mutate"' },
			{ kind: 'file', repo: 'fuz_schema', path: 'src/test/mutants.ts' },
			{ kind: 'workflow', repo: 'fuz_schema', lacks: 'mutate' }
		],
		source: '[mutants](https://github.com/fuzdev/fuz_schema/blob/main/docs/testing.md#mutants)'
	},
	{
		gate: 'Evidence links and file probes on this site',
		catches:
			"A link in this site's data whose file or heading is gone, and a file probe that no longer holds",
		runs: 'on_demand',
		where: 'This site',
		probes: [
			{ kind: 'file', repo: 'docs.fuz.dev', path: 'src/routes/evidence_check.task.ts' },
			{ kind: 'workflow', repo: 'docs.fuz.dev', lacks: 'evidence_check' }
		],
		source:
			'[evidence check](https://github.com/fuzdev/docs.fuz.dev/blob/main/CLAUDE.md#evidence-check)'
	},
	{
		gate: 'Wall time and instruction counts against a base',
		catches:
			'A performance regression: tsv fails a row past a committed percentage, and gro asks for a written reason',
		runs: 'on_demand',
		where: 'gro and tsv',
		probes: [
			{ kind: 'file', repo: 'gro', path: 'crates/xtask/src/bench/base.rs', has: '--base' },
			{ kind: 'workflow', repo: 'gro', lacks: 'xtask bench' },
			{ kind: 'file', repo: 'tsv', path: 'package.json', has: '"perf:ab"' },
			{ kind: 'check_script', repo: 'tsv', lacks: 'perf:ab' },
			{ kind: 'workflow', repo: 'tsv', lacks: 'perf:ab' }
		],
		source: '[measure](/skills/fuz-stack/references/rust-perf#measure)'
	}
];

/** mdz, one link each: where a repo's CI runs less than its local gate, or does not run. */
export const gate_gaps: Array<string> = [
	'The cross-backend suites of zzz run only locally: [its CI](https://github.com/fuzdev/zzz/blob/main/CLAUDE.md#development-workflow) runs the TypeScript and Rust gates and not them',
	"[zervo's CI](https://github.com/fuzdev/zervo/blob/main/.github/workflows/check.yml) builds and tests nothing, because its browser engine is too heavy to build on each push",
	'[blake3](https://github.com/fuzdev/blake3) has no CI, so its size limits and test vectors run only by hand and before a release',
	'[tsv-format](https://github.com/fuzdev/vscode-extension-tsv-format) has no CI, so its typecheck, build and tests run only locally',
	"[tsv's CI](https://github.com/fuzdev/tsv/blob/main/.github/workflows/check.yml) skips the two legs of its gate that read sibling checkouts, the wider Prettier round trip and corpus discovery",
	"pglet's CI runs the tasks of [its gate set](https://github.com/fuzdev/pglet/blob/main/CLAUDE.md#the-gate-runner) less two, the WebAssembly integration suite and the concurrency suite",
	"[zap's CI](https://github.com/fuzdev/zap/blob/main/.github/workflows/check.yml) has no build of gro's runtime, so the tests that evaluate config through it are skipped there, by an explicit allowance"
];

/**
 * The project a comparison checks: the one stack project its `project` text names. The
 * oracles page groups its rows by it, under an anchor that is the project's name.
 *
 * @throws Error when the text names no project or more than one, so a row is never left out of every group
 */
export const oracle_comparison_owner = (comparison: OracleComparison): StackProject => {
	const owners = stack_projects.filter((project) =>
		text_mentions_project(comparison.project, project)
	);
	if (owners.length !== 1) {
		throw new Error(
			`the comparison "${comparison.project}" names ${owners.length} stack projects, and a group needs one`
		);
	}
	return owners[0]!;
};

/** Every mdz string in this data that carries a link, with its record. */
export const coherence_entries = (): Array<EvidenceEntry> => [
	// a paragraph of the opening is an entry when it cites something
	...intro
		.filter((paragraph) => paragraph.includes(']('))
		.map((content) => ({
			record: 'the opening',
			content,
			label: 'The opening of the coherence section',
			path: coherence_index_path
		})),
	...failures.flatMap((failure) =>
		failure_reached_holds(failure).flatMap(({ rung, hold }) => {
			const record = hold_id(failure, rung);
			const place = {
				label: `${failure.name}, ${rungs[rung].label}: ${hold.label}`,
				path: coherence_family_paths[failure.family],
				anchor: record
			};
			return [
				...hold.evidence.map((content) => ({ record, content, ...place })),
				...(hold.wanted
					? [{ record: `${record}, wanted`, content: hold.wanted.source, ...place }]
					: [])
			];
		})
	),
	...moved_rules.map((m) => ({
		record: `moved: ${m.was}`,
		content: m.source,
		label: `${coherence_inventory_pages.moved.title}: ${m.was}`,
		path: coherence_inventory_pages.moved.path,
		anchor: moved_rule_id(m)
	})),
	...oracle_comparisons.flatMap((c) => {
		const record = `oracle: ${c.project} against ${c.against}`;
		const place = {
			label: `${coherence_inventory_pages.oracles.title}: ${c.project} against ${c.against}`,
			path: coherence_inventory_pages.oracles.path,
			anchor: oracle_comparison_id(c)
		};
		return [
			{ record, content: c.source, ...place },
			...(c.disciplines ?? []).map((d) => ({
				record: `${record}, ${d.discipline}`,
				content: d.source,
				...place
			}))
		];
	}),
	...kept_actions.map((a) => ({
		record: `action: ${a.action}`,
		content: a.source,
		label: `${coherence_inventory_pages.actions.title}: ${a.action}`,
		path: coherence_inventory_pages.actions.path,
		anchor: kept_action_id(a)
	})),
	...gates.map((g) => ({
		record: `gate: ${g.gate}`,
		content: g.source,
		label: `${coherence_inventory_pages.gates.title}: ${g.gate}`,
		path: coherence_inventory_pages.gates.path,
		anchor: gate_id(g)
	})),
	...gate_gaps.map((content) => ({
		record: 'gate gap',
		content,
		label: `${coherence_inventory_pages.gates.title}: CI gaps`,
		path: coherence_inventory_pages.gates.path,
		anchor: 'gaps'
	}))
];

/** Every probe in this data, with its record and where the record is shown. */
export const coherence_probes = (): Array<PlacedProbeEntry> => [
	...oracle_comparisons.flatMap((c) => {
		const record = `oracle: ${c.project} against ${c.against}`;
		const place = {
			label: `${coherence_inventory_pages.oracles.title}: ${c.project} against ${c.against}`,
			path: coherence_inventory_pages.oracles.path,
			anchor: oracle_comparison_id(c)
		};
		return [
			...(c.probes ?? []).map((probe) => ({ record, probe, ...place })),
			...(c.disciplines ?? []).flatMap((d) =>
				(d.probes ?? []).map((probe) => ({
					record: `${record}, ${d.discipline}`,
					probe,
					...place
				}))
			),
			...c.runs.flatMap((run) =>
				(run.probes ?? []).map((probe) => ({ record: `${record}, ${run.when}`, probe, ...place }))
			)
		];
	}),
	...gates.flatMap((g) =>
		(g.probes ?? []).map((probe) => ({
			record: `gate: ${g.gate}`,
			probe,
			label: `${coherence_inventory_pages.gates.title}: ${g.gate}`,
			path: coherence_inventory_pages.gates.path,
			anchor: gate_id(g)
		}))
	)
];
