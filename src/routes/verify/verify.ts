/**
 * The data behind the `/verify` page: the checks a reader can run on what the
 * stack publishes without taking the publisher's word, each with where it is
 * built and what it leaves out.
 *
 * The page renders these records as they are, so a claim is corrected here and
 * nowhere else. Every project named is one the Fuz stack page announces.
 * `src/routes/evidence_check.task.ts` resolves the links and checks the probes
 * of a file, and `src/test/probe.test.ts` checks the rest against the snapshot.
 *
 * @module
 */

import type { EvidenceEntry } from '#routes/evidence.ts';
import type { ClaimLine, PlacedProbeEntry } from '#routes/probe.ts';
import { record_projects } from '#routes/projects/project_mention.ts';
import { stack_projects, type StackProject } from '#routes/stack_projects.ts';

/** A check a reader can run on what the stack publishes, without taking the publisher's word. */
export interface VerificationCheck {
	/** Also the check's anchor on the page. */
	id: string;
	name: string;
	/** What passing the check tells a reader. */
	shows: string;
	/** Where the check is built, a line for each place. */
	built: Array<ClaimLine>;
	/** What the check leaves out, a line for each limit. */
	limits: Array<ClaimLine>;
	/** A tool of this site a reader can run the check with: its route, and what the link says. */
	tool?: { path: '/tools/hash'; label: string };
}

/** The day these claims were last checked against the repos, as an ISO date. */
export const claims_checked = '2026-12-20';

/** Whether the maintainer has checked this page's claims. */
export const reviewed: boolean = false;

/** Who wrote the page and its data. */
export const written_by = 'Claude Opus 5.5 and Claude Opus 5.6';

/** The page's opening, shown as plain text. */
export const intro =
	"Ways to check what the stack publishes without taking the publisher's word. Each says what a pass shows, where it is built, and what it leaves out.";

/**
 * Signing and the release log build on content addressing; reproducible builds stand apart.
 * A project's page shows a `built` or `limits` line alone, so each names its project.
 * A line that states a status (nothing published, inactive by default, deferred) or rests
 * on a named audit or CI step carries a probe of the text that says so.
 */
export const checks: Array<VerificationCheck> = [
	{
		id: 'addressing',
		name: 'Content addressing',
		tool: { path: '/tools/hash', label: 'hash a file in the browser' },
		shows:
			'The bytes in hand are the bytes that were named. An artifact is identified by the BLAKE3 hash of its content, so changed bytes no longer match the name.',
		built: [
			{
				text: 'fuz names a built artifact by the [hash of its binaries](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#two-hashes)'
			},
			{
				text: "fuz [re-hashes an artifact's binary](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#build-and-verification) against its recorded hash before switching to the artifact, and `fuz artifact verify` runs the same check on request"
			},
			{
				text: "fuz_forge's file store uses a file's BLAKE3 hash as its [address and only digest](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), and `fuzf file get` checks the bytes it receives against that hash"
			},
			{
				text: 'zap pins each fetched file, build source and apt key by the [BLAKE3 of the fetched bytes](https://github.com/fuzdev/zap/blob/main/docs/lock.md#two-kinds-of-fetched-content)'
			}
		],
		limits: [
			{
				text: "fuz's re-hash compares against a hash stored beside the binary, so it [detects corruption and accidental change](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#build-and-verification), not an attacker who runs as the same user and rewrites both"
			},
			{
				text: "fuz_forge's Rust server [streams a file from disk without re-hashing it](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), so the check is the client's to make",
				probes: [
					{
						kind: 'file',
						repo: 'fuz_forge',
						path: 'docs/distribution.md',
						has: 'streams a disk-backed file without re-hashing it'
					}
				]
			},
			{
				text: "`fuzf file get` checks against [the hash in fuz_forge's own metadata](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), so it catches damaged bytes and not a server that changes the bytes and the hash together. zap checks against its lock pin and `fuz tool install` against the signed manifest"
			},
			{
				text: 'zap mints a tracked pin from what its URL serves when the lock is written. It checks a signature first only for a `build` source that [declares `verify`](https://github.com/fuzdev/zap/blob/main/docs/lock.md#verification). Any other pin shows that the bytes are unchanged since then, not whose they were',
				probes: [
					{
						kind: 'file',
						repo: 'zap',
						path: 'docs/lock.md',
						has: 'A `build` source that declares `verify` (minisign) has its signature checked'
					}
				]
			}
		]
	},
	{
		id: 'signing',
		name: 'Signing',
		shows: "A holder of the publisher's key signed the bytes, whichever server delivered them.",
		built: [
			{
				text: "fuz checks a release's Ed25519 signature against the keys built into its binary. The binary [links verification only](https://github.com/fuzdev/fuz/blob/main/docs/signing.md#architecture), never the code that signs",
				probes: [
					{
						kind: 'file',
						repo: 'fuz',
						path: 'crates/xtask/src/check_release.rs',
						has: 'extra_forbidden: &["fuz_sign"]'
					},
					{ kind: 'workflow', repo: 'fuz', file: 'check.yml', has: 'cargo xtask check-release' }
				]
			},
			{
				text: "fuz's [verification flow](https://github.com/fuzdev/fuz/blob/main/docs/release_format.md#verification-flow) checks the manifest's signature before it downloads the tarball, then the tarball's hash and each binary's, and aborts on any failure"
			},
			{
				text: "fuz_forge's `fuzf tool publish` [signs an artifact with the publisher's key](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#signed-tool-artifacts), which the forge never holds"
			}
		],
		limits: [
			{
				text: 'fuz has no published release to fetch: its docs list the hosted install channel as [not yet there](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#status)',
				probes: [
					{
						kind: 'file',
						repo: 'fuz',
						path: 'CLAUDE.md',
						has: 'the hosted install channel (nothing published to fetch)'
					}
				]
			},
			{
				text: 'On a binary install of fuz the built-in key is the root: [trusting the first binary](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#trust-model) means trusting every later release that key signs'
			},
			{
				text: "fuz's install script checks no signature on a first binary: by default it compares a [SHA-512 digest from the same host](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#first-binary-bootstrap) that serves the bytes, which catches a corrupted download and not a compromised host",
				probes: [
					{
						kind: 'file',
						repo: 'fuz',
						path: 'scripts/install.sh',
						has: 'the `.sha512` sidecar beside the binary, on the same host'
					}
				]
			},
			{
				text: 'fuz_forge has [no published release](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#installing-from-a-release), and the release install it documents checks a SHA-512 file, not a signature',
				probes: [
					{
						kind: 'file',
						repo: 'fuz_forge',
						path: 'docs/distribution.md',
						has: 'No release is published yet'
					},
					{
						kind: 'file',
						repo: 'fuz_forge',
						path: 'docs/distribution.md',
						has: 'sha512sum -c fuzf-linux-x86_64.sha512'
					}
				]
			}
		]
	},
	{
		id: 'rebuilding',
		name: 'Reproducible builds',
		shows:
			'The binary is what the source builds: two builds of one commit come out the same, byte for byte.',
		built: [
			{
				text: "gro's binary builds [the same, byte for byte](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#reproducible-builds), from a clean checkout of one commit with the same toolchain and cargo home, wherever the checkout is"
			},
			{
				text: "gro's CI builds one commit at two paths and compares the binaries, a row of the [oracle table](/coherence/oracles)",
				probes: [
					{
						kind: 'workflow',
						repo: 'gro',
						file: 'check.yml',
						has: 'cargo xtask check-reproducible'
					}
				]
			},
			{
				text: 'fuz has `fuz artifact build --verify`, which [rebuilds and compares](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#cli-commands) the output hashes',
				probes: [
					{
						kind: 'file',
						repo: 'fuz',
						path: 'crates/fuz/src/build.rs',
						has: 'fn verify_reproducibility'
					}
				]
			}
		],
		limits: [
			{
				text: "gro's check [cannot see](https://github.com/fuzdev/gro/blob/main/crates/xtask/src/reproducible.rs) a build on another machine, with another toolchain or with another cargo home, so a pass in CI says nothing of a release's own bytes",
				probes: [
					{
						kind: 'file',
						repo: 'gro',
						path: 'crates/xtask/src/reproducible.rs',
						has: "What it can't see: a build on another machine"
					}
				]
			},
			{
				text: "gro links V8 as a [prebuilt archive](https://github.com/fuzdev/gro/blob/main/crates/xtask/src/v8_archive.rs) pinned by the hash it had when first fetched, since upstream publishes no checksum. Both builds of the check link that archive, so a pass shows that gro's own code reproduces, not V8's",
				probes: [
					{
						kind: 'file',
						repo: 'gro',
						path: 'crates/xtask/src/v8_archive.rs',
						has: 'Upstream publishes no checksum'
					}
				]
			},
			{
				text: "zap's lock says a build of gro is [not reproducible across machines](https://github.com/fuzdev/zap/blob/main/docs/lock.md#the-toolchain-pin), so its pin names one build",
				probes: [
					{
						kind: 'file',
						repo: 'zap',
						path: 'docs/lock.md',
						has: 'A build of gro is not reproducible across machines'
					}
				]
			},
			{
				text: "fuz's `--verify` rebuilds on the same machine only, and fuz lists reproducible builds with attestations from outside rebuilders as [deferred](https://github.com/fuzdev/fuz/blob/main/docs/deferred_security.md#generic-hardening)",
				probes: [
					{
						kind: 'file',
						repo: 'fuz',
						path: 'docs/deferred_security.md',
						has: 'Reproducible builds + rebuilder attestations'
					}
				]
			}
		]
	},
	{
		id: 'log',
		name: 'Release log',
		shows:
			'The release is the one everyone else was shown, and its publisher has not withdrawn it.',
		built: [
			{
				text: "fuz's [release log check](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md#what-it-adds) asks every configured witness for one signed, append-only list of releases. The release must be a row of the newest list, with the same hashes, and not revoked"
			},
			{
				text: "The fuz repo's `cargo xtask publish` and fuz_forge's `fuzf tool publish`, given a log repository, [record the release](https://github.com/fuzdev/fuz/blob/main/docs/release_log.md#recording-a-release) in that list"
			}
		],
		limits: [
			{
				text: "fuz's check is [implemented and inactive by default](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md): no public release log exists, and fuz checks nothing unless `FUZ_RELEASE_LOG_URL` names one",
				probes: [
					{
						kind: 'file',
						repo: 'fuz',
						path: 'docs/release_log_check.md',
						has: 'Status: implemented, inactive by default'
					}
				]
			},
			{
				text: "fuz's log [does not prevent a bad release](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md#limits): it makes a bad release a public, permanent row. A witness serving an old list hides a newer withdrawal from a machine that has not seen it"
			},
			{
				text: "The key that signs fuz's releases signs the log's head too, so the log alone [does not survive that key's compromise](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#key-compromise-response)"
			}
		]
	}
];

/** The page's sections, each check's name by its anchor, for the sidebar. */
export const verify_sections: Record<string, string> = Object.fromEntries(
	checks.map((c) => [c.id, c.name])
);

/** How many lines of one check name one project: where it is built, and what it leaves out. */
export interface VerifyCell {
	built: number;
	limits: number;
}

/** The checks against the projects their lines name, for the page's index. */
export interface VerifyIndex {
	/** Every project some line names, in the stack page's order. */
	projects: Array<StackProject>;
	/** A row for each check, in page order, with a cell for each of `projects`. */
	rows: Array<{ check: VerificationCheck; cells: Array<VerifyCell> }>;
}

/**
 * The checks against the projects their lines name. A line that names two projects
 * counts under each, as each project's page lists it.
 */
export const verify_index = (list: Array<VerificationCheck> = checks): VerifyIndex => {
	const named = list.map((check) => ({
		check,
		built: check.built.map((line) => record_projects(line)),
		limits: check.limits.map((line) => record_projects(line))
	}));
	const all = new Set(named.flatMap((row) => [...row.built, ...row.limits].flat()));
	const projects = stack_projects.filter((project) => all.has(project));
	return {
		projects,
		rows: named.map(({ check, built, limits }) => ({
			check,
			cells: projects.map((project) => ({
				built: built.filter((line) => line.includes(project)).length,
				limits: limits.filter((line) => line.includes(project)).length
			}))
		}))
	};
};

/** Every mdz string in this page's data that carries a link, with its record, in page order. */
export const verify_entries = (): Array<EvidenceEntry> =>
	checks.flatMap((c) =>
		[...c.built, ...c.limits].map((line) => ({
			record: `verify: ${c.id}`,
			content: line.text,
			label: `Verifying what the stack publishes: ${c.name}`,
			path: '/verify',
			anchor: c.id
		}))
	);

/** Every probe in this page's data, with its record and where the record is shown. */
export const verify_probes = (): Array<PlacedProbeEntry> =>
	checks.flatMap((c) =>
		[...c.built, ...c.limits].flatMap((line) =>
			(line.probes ?? []).map((probe) => ({
				record: `verify: ${c.id}`,
				probe,
				label: `Verifying what the stack publishes: ${c.name}`,
				path: '/verify',
				anchor: c.id
			}))
		)
	);
