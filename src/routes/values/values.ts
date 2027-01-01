/**
 * The data behind the `/values` page: the values the Fuz stack is measured
 * against, the kind of thing each one is, the order each project states them in,
 * how that order changes by context, and decisions where one value beat another.
 *
 * The page renders these records as they are, so a claim is corrected here and
 * nowhere else. Every sentence is a claim about the stack that a reader can check,
 * and every project named is one the Fuz stack page announces: an unannounced
 * project may inform a value and is never cited. `src/routes/evidence_check.task.ts`
 * resolves the links, checks the probes of a file, and holds
 * `src/routes/stack_projects.ts` to that page.
 *
 * @module
 */

import type { PaletteVariant } from '@fuzdev/fuz_css/variable_data.ts';

import type { EvidenceEntry } from '#routes/evidence.ts';
import type { ClaimLine, PlacedProbeEntry } from '#routes/probe.ts';
import type { StackProjectName } from '#routes/stack_projects.ts';

/** A value a design is measured against. Performance is one value with several axes. */
export type ValueId =
	'correctness' | 'security' | 'performance' | 'controllability' | 'simplicity' | 'ownership';

/** What performance is measured along. */
export type AxisId = 'speed' | 'startup' | 'size' | 'memory' | 'worst_case';

/** Anything a project ranks: a value, or one axis of performance. */
export type TermId = Exclude<ValueId, 'performance'> | AxisId;

/** The role a value plays in a decision, which is why one ranked list does not hold them. */
export type ValueKindId = 'gate' | 'default' | 'objective' | 'budget' | 'overarching';

export interface ValueKind {
	label: string;
	meaning: string;
}

export interface Term {
	label: string;
	kind: ValueKindId;
	/** The fuz_css palette the term is drawn in, the same wherever it appears. */
	palette: PaletteVariant;
}

export interface Value {
	/** Also the value's anchor on the page. */
	id: ValueId;
	name: string;
	/** The terms the value is ranked as: itself, or for performance its axes. */
	terms: Array<TermId>;
	/** What the value asks for, as one sentence. */
	means: string;
	/** The question to ask of a design. */
	question: string;
	/**
	 * mdz, each entry linking one public artifact: a decision already made that
	 * passes the question. A value that shows up in more than one place has one each.
	 */
	passes: Array<string>;
	/**
	 * Where the stack falls short of it today, a line for each place: a project's own
	 * statement that something is unfinished, unmeasured or ungated, or a table of this
	 * site that shows it. A shortfall no public artifact states is not listed.
	 */
	shortfalls: Array<ClaimLine>;
}

/** One entry in a project's stated order: a term, or something outside this page's set. */
export interface OrderItem {
	/** `null` for something the project ranks that is not one of this page's terms. */
	term: TermId | null;
	/** The project's own wording. */
	label: string;
}

/** The order a project states its priorities in. */
export interface StatedOrder {
	project: StackProjectName;
	/** Highest first. A rank with several items is one the project gives them together. */
	ranks: Array<Array<OrderItem>>;
	/** What the project says applies to every choice and ranks nowhere. */
	overarching?: OrderItem;
	/** mdz with one link, to where the order is stated. */
	source: string;
}

/** A short statement of the page's own, with the artifacts it rests on. */
export interface Passage {
	text: string;
	/** mdz, each entry linking one public artifact. */
	evidence: Array<string>;
}

/** A situation that sets the order among the performance axes. */
export interface Context {
	id: string;
	name: string;
	/** Highest first. A rank with several axes is a tie. */
	order: Array<Array<AxisId>>;
	why: string;
	/** mdz with one link. */
	source: string;
}

/** A recorded decision where one term beat another. */
export interface Decision {
	project: StackProjectName;
	won: TermId;
	lost: TermId;
	chose: string;
	cost: string;
	/** mdz with one link, to where the decision is recorded. */
	source: string;
}

/** The day these claims were last checked against the repos, as an ISO date. */
export const claims_checked = '2026-12-31';

/** Whether the maintainer has checked this page's claims. */
export const reviewed: boolean = false;

/** The models that wrote this file and the page that renders it. */
export const written_by = 'Claude Fable 5.2 and Claude Opus 5.6';

/** In the order the page shows them. */
export const value_kinds: Record<ValueKindId, ValueKind> = {
	gate: {
		label: 'Gate',
		meaning:
			'It is a floor: it has to hold before anything else is weighed, and what goes beyond it is weighed like the rest.'
	},
	default: {
		label: 'Default',
		meaning: 'The safe form is what happens unless someone asks otherwise.'
	},
	objective: {
		label: 'Objective',
		meaning: 'Any gain is worth having, weighed against what it costs.'
	},
	budget: {
		label: 'Budget',
		meaning: 'Less is better, and an increase needs a return.'
	},
	overarching: {
		label: 'Overarching',
		meaning: 'It applies to every choice, usually outside the ranking.'
	}
};

export const value_kind_ids = Object.keys(value_kinds) as Array<ValueKindId>;

/** In the order the page shows them, which is also the order a pair of decided terms is named in. */
export const terms: Record<TermId, Term> = {
	correctness: { label: 'correctness', kind: 'gate', palette: 'a' },
	security: { label: 'security', kind: 'gate', palette: 'c' },
	speed: { label: 'speed', kind: 'objective', palette: 'b' },
	startup: { label: 'startup', kind: 'objective', palette: 'h' },
	worst_case: { label: 'worst case', kind: 'gate', palette: 'f' },
	size: { label: 'size', kind: 'budget', palette: 'd' },
	memory: { label: 'memory', kind: 'budget', palette: 'g' },
	controllability: { label: 'controllability', kind: 'default', palette: 'e' },
	simplicity: { label: 'simplicity', kind: 'overarching', palette: 'i' },
	ownership: { label: 'ownership', kind: 'overarching', palette: 'j' }
};

export const term_ids = Object.keys(terms) as Array<TermId>;

/** The purpose the values serve, in the project's own published words. */
export const headword = {
	text: 'The purpose is human agency: software one can own, control, extend, and swap out. A design is checked against the values below.',
	source:
		'The Fuz [intro post](https://www.fuz.dev/blog/1-fuz-is-a-free-software-stack-for-human-agency)'
};

/** How a claim about any of the values is made. A method, not a ranked value. */
export const method: Passage = {
	text: 'A performance claim comes from a measurement, and the measurement is published where the work loses too. A trade that was built and declined is recorded with its numbers. A thing not built is called planned.',
	evidence: [
		'The [fuz_schema README](https://github.com/fuzdev/fuz_schema/blob/main/README.md), which lists where other libraries are faster',
		"fuz_schema's [record of trades](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md) that were built, measured and declined",
		"fuz's [policy](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy) to measure rather than guess, and to say planned when a thing is not built"
	]
};

/** What efficiency means here, which the page shows as a field of performance. */
export const efficiency: Passage = {
	text: 'The stance under performance: every cost names its reason, and the cheapest work is the work not done.',
	evidence: [
		"fuz_schema's [priorities](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities), where a feature not everyone needs is a separate export that bundles to nothing unused",
		"gro's [design](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design), where the wins are startup, loading, caching and work avoided",
		"zervo's [window](https://github.com/fuzdev/zervo/blob/main/README.md#what-it-is), which sleeps until a window event or the engine wakes it"
	]
};

/** What each section of the page opens with: what its records are and how to read them. */
export const passages = {
	values:
		'Each value has a question to ask of a design, the decisions that pass it, and where the stack falls short of it.',
	kinds:
		'The values are of different kinds, so no one ranked list holds them. Each is shown as the kind it usually is, and a project can treat it as another:',
	orders:
		'Each column is the order one project states, highest first, in its own words. Items side by side share a rank, and a grey item is one this page does not track. Point at an item to find it in the other columns.',
	contexts:
		'Each entry is an order among the axes of performance: where it holds, why, and a document it rests on.',
	decisions:
		'These are recorded decisions where one value, or one axis of performance, won over another, grouped by the pair. A pair decided both ways comes first, and its entries show what the answer turned on: the context, which cost was meant, or a default.'
};

/** In rough order of priority, which is the order the page shows them. */
export const values: Array<Value> = [
	{
		id: 'correctness',
		name: 'Correctness',
		terms: ['correctness'],
		means:
			'The software does what it says and nothing else, including when something fails, held to a reference where one exists.',
		question: 'Where does it do something other than what it says, and what would show it?',
		passes: [
			"fuz_schema's [priorities](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities), where a fix for over-acceptance goes ahead of speed and size",
			"pglet's [crash-safety tests](https://github.com/fuzdev/pglet/blob/main/README.md#status-early-and-not-safe-for-real-data), which kill a real process and replay the writes a power loss could leave behind"
		],
		shortfalls: [
			{
				text: "The [oracle table](/coherence/oracles) lists a comparison for only some of the stack's projects. Some of the comparisons it lists run in CI on a push or on a timer, before a release or on demand, not on every change"
			},
			{
				text: "tsv's [README](https://github.com/fuzdev/tsv/blob/main/README.md#tsv) says its parsers' rejection of invalid code is unfinished",
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'README.md',
						has: 'negative cases (rejecting invalid code) are unfinished'
					}
				]
			}
		]
	},
	{
		id: 'security',
		name: 'Security',
		terms: ['security'],
		means:
			'Code reaches only what it was handed, data reaches only who it is meant for, and a misconfiguration with a security consequence fails loudly.',
		question: 'What can someone do or learn through this that they should not?',
		passes: [
			"fuz's [values and policy](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy), where security comes first, then performance, and as little information as possible is leaked",
			"gro's [authority model](https://github.com/fuzdev/gro/blob/main/src/docs/authority.md#imports-or-globals), where authority enters by import and no global carries it",
			'The fuz-stack [spine rules](/skills/fuz-stack/references/rust-spine#rules), where a misconfiguration with a security consequence refuses the boot instead of running degraded',
			"fuz_app's [composable suites](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#composable-test-suites), which give an app built on it the attack-surface, adversarial-header, rate-limiting and data-exposure suites fuz_app runs on itself",
			"fuz_app's [cross-backend tests](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend), where one set of security cases, among them the credential ceiling, the privilege gates and login enumeration, runs over the wire against each backend",
			"fuz_app's [security reference](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#security-posture), which names the threats its auth stack is designed against"
		],
		shortfalls: [
			{
				text: "gro's security model says its security is not finished, and lists the [open questions](https://github.com/fuzdev/gro/blob/main/src/docs/authority.md#open-questions) it knows of",
				probes: [
					{
						kind: 'file',
						repo: 'gro',
						path: 'src/docs/authority.md',
						has: "Security is the north star, and it isn't finished"
					}
				]
			},
			{
				text: "fuz_forge's [README](https://github.com/fuzdev/fuz_forge/blob/main/README.md) says its security is not ready to be trusted",
				probes: [
					{
						kind: 'file',
						repo: 'fuz_forge',
						path: 'README.md',
						has: 'its security is not ready to be trusted'
					}
				]
			}
		]
	},
	{
		id: 'performance',
		name: 'Performance',
		terms: ['speed', 'startup', 'worst_case', 'size', 'memory'],
		means:
			'Fast for the person waiting and light on the machine it runs on. Where the code runs decides which cost matters most, spending one to save another needs a reason, and what an input can force has a limit.',
		question: 'What does this cost, who pays it, and what measurement shows it is worth it?',
		passes: [
			'The fuz-stack [performance reference](/skills/fuz-stack/references/rust-perf#measure), where a claim comes from a harness and states its noise floor',
			"fuz's [daemon](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#scope), where a long-running workload is tied to client demand and one watcher serves many clients",
			"fuz_app's [password hashing](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#password-hashing), where the hashes running at once, and so the memory a burst of logins can take, are capped",
			"fuz_schema's [comparison](https://github.com/fuzdev/fuz_schema/blob/main/README.md#fuz_schema), where its interpreted mode holds the least memory of the libraries measured"
		],
		shortfalls: [
			{
				text: "zervo's [known gaps](https://github.com/fuzdev/zervo/blob/main/docs/compat.md#a-hidden-window-isnt-throttled) say a hidden window keeps waking for a page that is animating",
				probes: [
					{
						kind: 'file',
						repo: 'zervo',
						path: 'docs/compat.md',
						has: "### A hidden window isn't throttled"
					}
				]
			},
			{
				text: "fuz_code's [browser benchmark results](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#cost-model) are pasted in by hand, and the benchmark it calls its regression gate runs outside a browser",
				probes: [
					{
						kind: 'file',
						repo: 'fuz_code',
						path: 'CLAUDE.md',
						has: 'hand-pasted from the browser benchmark UI'
					},
					{
						kind: 'file',
						repo: 'fuz_code',
						path: 'CLAUDE.md',
						has: 'The internal benchmark above is the regression gate'
					}
				]
			},
			{
				text: "fuz_schema's grade [checks](https://github.com/fuzdev/fuz_schema/blob/main/docs/grading.md#rules) the heap each further schema retains, and only lists what allocates more or retains more in total",
				probes: [
					{
						kind: 'file',
						repo: 'fuz_schema',
						path: 'docs/grading.md',
						has: 'lists what allocates more, retains'
					}
				]
			},
			{
				text: 'tsv [pins the few type widths](https://github.com/fuzdev/tsv/blob/main/docs/performance.md#10-tsv_debug-ast_census--tsv_debug-type_sizes--the-density-pair) a change must not move, and prints the rest',
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'docs/performance.md',
						has: 'those pin the few widths a change must not move'
					}
				]
			}
		]
	},
	{
		id: 'controllability',
		name: 'Controllability',
		terms: ['controllability'],
		means:
			"What the software can reach and will do is visible and bounded before it acts, what it did is visible after, and doing more is a person's decision.",
		question:
			'Where does a person read what this can do and what it did, and who decides when it does more?',
		passes: [
			'In the source: the fuz-stack [dependency injection](/skills/fuz-stack/references/dependency-injection#the-convention) convention, where a side effect is a parameter and a root decides what is passed',
			"At the boundary: gro's [host modules](https://github.com/fuzdev/gro/blob/main/src/docs/host_modules.md#where-to-import-them), where a root imports authority, narrows it and hands it down",
			"At run time: zap's [reviewed-plan rule](https://github.com/fuzdev/zap/blob/main/docs/concepts.md#a-wetrun-executes-only-the-plan-you-reviewed), where a wetrun executes only a plan zap printed as a preview or one whose hash the caller names",
			"Afterward: fuz_app's [audit log](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#audit-logging), where a change and the row that reports it commit together or not at all"
		],
		shortfalls: [
			{
				text: "That library code takes its effects as parameters is a written rule. gro tests the rule, by what a module's imports reach, over [named lists of its own modules](https://github.com/fuzdev/gro/blob/main/src/test/package_module_closure.test.ts)",
				probes: [
					{
						kind: 'file',
						repo: 'gro',
						path: 'src/test/package_module_closure.test.ts',
						has: 'const PACKAGE_MODULES = ['
					}
				]
			},
			{
				text: "gro's policy file [accepts so far](https://github.com/fuzdev/gro/blob/main/src/docs/authority.md#the-policy-file) a project's listed tasks and, for a package, the args, exit, stdout, stderr, fs and net grants. It does not yet accept env or spawn for a package",
				probes: [
					{
						kind: 'file',
						repo: 'gro',
						path: 'crates/gro_runtime/src/policy.rs',
						has: 'Capability::Env | Capability::Spawn => false'
					}
				]
			}
		]
	},
	{
		id: 'simplicity',
		name: 'Simplicity',
		terms: ['simplicity'],
		means:
			'Small enough to audit and to hold in one head: few dependencies, few concepts, one way to do a thing.',
		question: 'What could this do without?',
		passes: [
			"gro's [design](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design), where staying simple and small is what keeps the surface small enough to audit",
			"tsv's [formatter](https://github.com/fuzdev/tsv/blob/main/README.md#tsv), which has a single style and no style options"
		],
		shortfalls: [
			{
				text: "gro's runtime is [bootstrapped on deno_core](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design) and Deno's web-standards extension crates, which it uses thinly behind its own seams so each can be rewritten on its own",
				probes: [
					{
						kind: 'file',
						repo: 'gro',
						path: 'src/docs/runtime.md',
						has: "It's bootstrapped on [deno_core]"
					}
				]
			}
		]
	},
	{
		id: 'ownership',
		name: 'Ownership',
		terms: ['ownership'],
		means:
			'The software runs on a machine its user controls, with no service in the middle. They can take their data with them, and change or swap out any part of it.',
		question:
			'Could a person keep running this, change it, and leave with their data, without asking anyone?',
		passes: [
			"fuz's [values and policy](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy), where infrastructure is something a person can own, works offline, and keeps sensitive data in local files, and the code is 0BSD-licensed",
			"fuz_app's [Rust twin](https://github.com/fuzdev/fuz_app/blob/main/CLAUDE.md#the-rust-twin), where an app can swap its TypeScript server for a Rust one, or back, over the same database",
			"cord's [backups](https://github.com/fuzdev/cord/blob/main/DEPLOY.md#a-copy-off-the-host), where whoever runs an instance can copy its database and files to a machine of their own"
		],
		shortfalls: [
			{
				text: "cord's [self-hosting](https://github.com/fuzdev/cord/blob/main/README.md#planned-shape) is so far a setup for a single Debian host, with docker compose and a self-hosting guide planned",
				probes: [
					{
						kind: 'file',
						repo: 'cord',
						path: 'README.md',
						has: 'is planned, along with a self-hosting guide'
					}
				]
			},
			{
				text: "zzz's [setup](https://github.com/fuzdev/zzz/blob/main/README.md#setup) says a build from a clone of its repo alone is not reproducible yet",
				probes: [
					{
						kind: 'file',
						repo: 'zzz',
						path: 'README.md',
						has: "building from a bare clone isn't yet"
					}
				]
			},
			{
				text: "tsv's [README](https://github.com/fuzdev/tsv/blob/main/README.md#tsv) says it can be extended only by using its Rust crates as libraries or by forking it",
				probes: [
					{
						kind: 'file',
						repo: 'tsv',
						path: 'README.md',
						has: 'limited to using its Rust crates as libraries (or forking)'
					}
				]
			}
		]
	}
];

/** In the order the page shows them. */
export const stated_orders: Array<StatedOrder> = [
	{
		project: 'gro',
		ranks: [
			[{ term: 'security', label: 'security' }],
			[{ term: 'correctness', label: 'web-standards conformance' }],
			[{ term: 'controllability', label: 'developer control and ergonomics' }],
			[{ term: 'speed', label: 'speed, startup first' }],
			[
				{ term: 'size', label: 'binary size' },
				{ term: 'memory', label: 'memory' }
			]
		],
		overarching: { term: 'simplicity', label: 'simple and small' },
		source:
			"[gro's runtime design](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design)"
	},
	{
		project: 'tsv',
		ranks: [
			[{ term: 'correctness', label: 'correctness' }],
			[{ term: 'speed', label: 'speed' }],
			[
				{ term: 'size', label: 'binary size' },
				{ term: 'memory', label: 'memory usage' }
			],
			[{ term: null, label: 'extensibility, modularity, reusability' }]
		],
		overarching: { term: 'simplicity', label: 'staying simple' },
		source: 'The [tsv README](https://github.com/fuzdev/tsv/blob/main/README.md#tsv)'
	},
	{
		project: 'fuz_schema',
		ranks: [
			[{ term: 'correctness', label: 'correctness' }],
			[
				{ term: 'speed', label: 'speed' },
				{ term: 'size', label: 'size' }
			],
			[{ term: 'memory', label: 'memory' }],
			[{ term: 'simplicity', label: 'simplicity of the internals' }],
			[{ term: null, label: 'flexibility' }]
		],
		source:
			"[fuz_schema's priorities](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities)"
	},
	{
		project: 'fuz',
		ranks: [
			[{ term: 'security', label: 'security' }],
			[
				{ term: 'startup', label: 'performance: fast startup' },
				{ term: 'speed', label: 'minimal overhead, efficient IPC' }
			]
		],
		source: "[fuz's values](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy)"
	},
	{
		project: 'fuz_code',
		ranks: [[{ term: 'correctness', label: 'correct' }], [{ term: 'speed', label: 'fast' }]],
		source:
			"[fuz_code's guidelines](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#development-guidelines)"
	},
	{
		project: 'pglet',
		ranks: [
			[
				{ term: 'size', label: 'size' },
				{ term: 'startup', label: 'startup' }
			],
			[{ term: null, label: 'feature completeness' }]
		],
		source: "[pglet's tradeoffs](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md#tradeoffs)"
	}
];

/** In the order the page shows them. */
export const contexts: Array<Context> = [
	{
		id: 'steady',
		name: 'A tool run over many files',
		order: [['speed'], ['size', 'memory']],
		why: 'tsv states speed first, then binary size and memory usage, and says a minimal build matters more for WASM.',
		source: 'The [tsv README](https://github.com/fuzdev/tsv/blob/main/README.md#design)'
	},
	{
		id: 'loop',
		name: 'A short command, called in a loop',
		order: [['startup'], ['speed'], ['size', 'memory']],
		why: 'Startup comes first within speed, since short-lived invocations dominate a loop an agent drives.',
		source:
			"[gro's runtime design](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design)"
	},
	{
		id: 'bundle',
		name: 'A library in a bundle',
		order: [['speed', 'size'], ['memory']],
		why: 'fuz_schema ranks speed and size together, and a written rule prices the bytes every user pays: roughly a 10% speedup per 50 gzipped bytes of core.',
		source:
			"[fuz_schema's grading rules](https://github.com/fuzdev/fuz_schema/blob/main/docs/grading.md#rules)"
	},
	{
		id: 'wasm',
		name: 'WASM in a browser bundle',
		order: [['size'], ['speed']],
		why: 'A browser bundle cannot spend bytes for speed the way a host can.',
		source: 'The [WASM reference](/skills/fuz-stack/references/wasm-patterns#component-model)'
	},
	{
		id: 'host',
		name: 'WASM run by a host',
		order: [['speed'], ['size']],
		why: 'A host can spend bytes for speed where a browser bundle cannot.',
		source: 'The [WASM reference](/skills/fuz-stack/references/wasm-patterns#component-model)'
	},
	{
		id: 'untrusted',
		name: 'Input a remote party wrote',
		order: [['worst_case'], ['speed', 'size'], ['memory']],
		why: 'fuz_schema ranks a fix for the time or memory an input can force alongside correctness, ahead of speed and size.',
		source:
			"[fuz_schema's priorities](https://github.com/fuzdev/fuz_schema/blob/main/README.md#priorities)"
	},
	{
		id: 'fixture',
		name: 'A database for tests',
		order: [['size', 'startup'], ['speed']],
		why: "pglet's bar is to beat PGlite on startup and size and stay within an acceptable factor of SQLite on throughput.",
		source:
			"[pglet's plan](https://github.com/fuzdev/pglet/blob/main/PLAN.md#1-size-and-startup--benchmarking--size-lock-in)"
	}
];

/** In the order the page shows them. */
export const decisions: Array<Decision> = [
	{
		project: 'fuz_schema',
		won: 'correctness',
		lost: 'speed',
		chose:
			'A strict object checks each input key against its entries, where counting the keys was faster and could let an unknown key through',
		cost: "The check's share of a strict object's parse time",
		source:
			'[declined](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#the-unknown-key-check-by-counting-the-keys)'
	},
	{
		project: 'fuz_code',
		won: 'correctness',
		lost: 'speed',
		chose: 'A correctness gain that costs a few percent is taken',
		cost: 'A few percent of speed, with the gain weighed against speed only where it would make some input pathological',
		source:
			'[guidelines](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#development-guidelines)'
	},
	{
		project: 'pglet',
		won: 'correctness',
		lost: 'speed',
		chose: "Float text written as PostgreSQL writes it, not as Rust's shortest spelling",
		cost: "A measured slowdown against Rust's own formatting",
		source:
			'[tradeoffs](https://github.com/fuzdev/pglet/blob/main/TRADEOFFS.md#float-text-186s-digits-at-a-measured-cost)'
	},
	{
		project: 'fuz_forge',
		won: 'correctness',
		lost: 'simplicity',
		chose:
			'A TypeScript server kept as the reference twin of the Rust one. A cross-backend harness and shared fixtures hold the two to wire parity, apart from documented divergences',
		cost: 'Two servers to keep in step',
		source: '[overview](https://github.com/fuzdev/fuz_forge/blob/main/CLAUDE.md#overview)'
	},
	{
		project: 'fuz_app',
		won: 'security',
		lost: 'speed',
		chose:
			"A login for an unknown account verifies a dummy password hash, so its timing matches a wrong password's",
		cost: 'An Argon2id verification on each login for an unknown account',
		source:
			'[security](https://github.com/fuzdev/fuz_app/blob/main/docs/security.md#account-enumeration-prevention)'
	},
	{
		project: 'fuz_schema',
		won: 'worst_case',
		lost: 'size',
		chose:
			'An issue path built by a push, where copying the path at each level made a deep input with many issues take time in the cube of its size',
		cost: 'The gzipped bytes the copy saved',
		source:
			'[declined](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#a-prefix-that-copies-the-path)'
	},
	{
		project: 'gro',
		won: 'speed',
		lost: 'security',
		chose:
			'One realm, intrinsics left mutable and the JIT on for runs, by default, for speed and compatibility',
		cost: 'Some hardening, with freezing the intrinsics designed for confined runs and not built',
		source: '[runtime design](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design)'
	},
	{
		project: 'tsv',
		won: 'speed',
		lost: 'size',
		chose: 'Profile-guided builds of the shipped CLI and N-API addon',
		cost: 'Larger binaries',
		source:
			'[performance](https://github.com/fuzdev/tsv/blob/main/docs/performance.md#profile-guided-builds)'
	},
	{
		project: 'blake3',
		won: 'size',
		lost: 'speed',
		chose: 'A second build without SIMD, about 30% smaller, for where bundle size matters',
		cost: 'In that build, the two to three times SIMD gain on large inputs',
		source: '[install](https://github.com/fuzdev/blake3/blob/main/README.md#install)'
	},
	{
		project: 'fuz_schema',
		won: 'speed',
		lost: 'memory',
		chose:
			'A lowercase conversion that always copies, where a test that skips the copy allocated less and ran slower',
		cost: 'A copy allocated for a string already lowercase',
		source:
			'[declined](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#to_lower_case-returning-an-input-already-lowercase)'
	},
	{
		project: 'fuz_schema',
		won: 'memory',
		lost: 'speed',
		chose:
			'No map from key to position held by each object schema, where one made some lookups faster',
		cost: "The faster lookup on input out of the schema's order",
		source:
			'[declined](https://github.com/fuzdev/fuz_schema/blob/main/docs/declined.md#a-map-from-each-key-to-its-position)'
	},
	{
		project: 'tsv',
		won: 'speed',
		lost: 'simplicity',
		chose:
			'Hand-written copies of a word loop kept, where folding them onto one shared walker ran more instructions',
		cost: 'Duplicated code, each copy with its own proof',
		source:
			'[performance method](https://github.com/fuzdev/tsv/blob/main/docs/performance_method.md#a-sorted-table-search-whose-answer-is-a-few-bytes-away-is-a-scan--and-the-class-belongs-to-the-document-not-the-ask)'
	}
];

/** The decisions that weigh one pair of terms, whichever of the two won. */
export interface DecisionPair {
	/** The pair, in the terms' own order. */
	terms: [TermId, TermId];
	/** Whether each term won at least once, so the answer turned on something other than the pair. */
	both_ways: boolean;
	/** In the data's order. */
	decisions: Array<Decision>;
}

/**
 * The decisions grouped by the pair of terms each weighs: the pairs decided both ways
 * first, then the rest, each group in the order the data first names its pair.
 */
export const decision_pairs = (list: Array<Decision> = decisions): Array<DecisionPair> => {
	const by_pair: Map<string, { terms: [TermId, TermId]; decisions: Array<Decision> }> = new Map();
	for (const decision of list) {
		const pair_terms: [TermId, TermId] =
			term_ids.indexOf(decision.won) < term_ids.indexOf(decision.lost)
				? [decision.won, decision.lost]
				: [decision.lost, decision.won];
		const key = pair_terms.join('|');
		let pair = by_pair.get(key);
		if (!pair) by_pair.set(key, (pair = { terms: pair_terms, decisions: [] }));
		pair.decisions.push(decision);
	}
	const pairs = Array.from(by_pair.values(), (pair) => ({
		...pair,
		both_ways: new Set(pair.decisions.map((decision) => decision.won)).size > 1
	}));
	return [...pairs.filter((pair) => pair.both_ways), ...pairs.filter((pair) => !pair.both_ways)];
};

// the page's route, which every entry of this data is shown on
const VALUES_PATH = '/values' as const;

/** Every mdz string in this page's data that carries a link, with its record, in page order. */
export const values_entries = (): Array<EvidenceEntry> => [
	{
		record: 'headword',
		content: headword.source,
		label: 'The values, on their purpose',
		path: VALUES_PATH
	},
	...method.evidence.map((content) => ({
		record: 'method',
		content,
		label: 'The values, on how a claim is made',
		path: VALUES_PATH
	})),
	...efficiency.evidence.map((content) => ({
		record: 'efficiency',
		content,
		label: 'The values, on efficiency',
		path: VALUES_PATH,
		anchor: 'performance'
	})),
	...values.flatMap((v) => [
		...v.passes.map((content) => ({
			record: `value: ${v.id}`,
			content,
			label: `${v.name}, a decision that passes it`,
			path: VALUES_PATH,
			anchor: v.id
		})),
		...v.shortfalls.map((line) => ({
			record: `shortfall: ${v.id}`,
			content: line.text,
			label: `${v.name}, where the stack falls short`,
			path: VALUES_PATH,
			anchor: v.id
		}))
	]),
	...stated_orders.map((o) => ({
		record: `order: ${o.project}`,
		content: o.source,
		label: `The order ${o.project} states`,
		path: VALUES_PATH,
		anchor: 'orders'
	})),
	...contexts.map((c) => ({
		record: `context: ${c.id}`,
		content: c.source,
		label: `Performance by context: ${c.name}`,
		path: VALUES_PATH,
		anchor: 'contexts'
	})),
	...decisions.map((d) => ({
		record: `decision: ${d.project}, ${d.won} over ${d.lost}`,
		content: d.source,
		label: `A decision of ${d.project}: ${terms[d.won].label} over ${terms[d.lost].label}`,
		path: VALUES_PATH,
		anchor: 'decisions'
	}))
];

/** Every probe in this page's data, with its record and where the record is shown. */
export const values_probes = (): Array<PlacedProbeEntry> =>
	values.flatMap((v) =>
		v.shortfalls.flatMap((line) =>
			(line.probes ?? []).map((probe) => ({
				record: `shortfall: ${v.id}`,
				probe,
				label: `${v.name}, where the stack falls short`,
				path: VALUES_PATH,
				anchor: v.id
			}))
		)
	);
