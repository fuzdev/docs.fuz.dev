/**
 * The data behind the `/verify` page: the checks a reader can run on what the
 * stack publishes without taking the publisher's word, each with where it is
 * built and what it leaves out.
 *
 * The page renders these records as they are, so a claim is corrected here and
 * nowhere else. Every project named is one the Fuz stack page announces.
 * `src/routes/evidence_check.task.ts` resolves the links.
 *
 * @module
 */

import type { EvidenceEntry } from '#routes/evidence.ts';

/** A check a reader can run on what the stack publishes, without taking the publisher's word. */
export interface VerificationCheck {
	/** Also the check's anchor on the page. */
	id: string;
	name: string;
	/** What passing the check tells a reader. */
	shows: string;
	/** mdz, each entry linking one public artifact: where the check is built. */
	built: Array<string>;
	/** mdz, each entry linking one public artifact: what the check leaves out. */
	limits: Array<string>;
}

/** The day these claims were last checked against the repos, as an ISO date. */
export const claims_checked = '2026-12-20';

/** Whether the maintainer has checked this page's claims. */
export const reviewed: boolean = false;

/** Who wrote the page and its data. */
export const written_by = 'Claude Opus 5.5';

/** The page's opening, shown as plain text. */
export const intro =
	"What a reader can check of what the stack publishes without taking the publisher's word. Each check says what passing it shows, where it is built, and what it leaves out.";

/**
 * Signing and the release log build on content addressing; reproducible builds stand apart.
 * A project's page shows a `built` or `limits` line alone, so each names its project.
 */
export const checks: Array<VerificationCheck> = [
	{
		id: 'addressing',
		name: 'Content addressing',
		shows:
			'The bytes in hand are the bytes that were named. An artifact is identified by the BLAKE3 hash of its content, so changed bytes no longer match the name.',
		built: [
			'fuz names a built artifact by the [hash of its binaries](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#two-hashes)',
			"fuz [re-hashes an artifact's binary](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#build-and-verification) against its recorded hash before switching to the artifact, and `fuz artifact verify` runs the same check on request",
			"fuz_forge's file store uses a file's BLAKE3 hash as its [address and only digest](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), and `fuzf file get` checks the bytes it receives against it",
			'zap pins each fetched file, build source and apt key by the [BLAKE3 of the fetched bytes](https://github.com/fuzdev/zap/blob/main/docs/lock.md#two-kinds-of-fetched-content)'
		],
		limits: [
			"fuz's re-hash compares against a hash stored beside the binary, so it [detects corruption and accidental change](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#build-and-verification), not an attacker who runs as the same user and rewrites both",
			"fuz_forge's Rust server [streams a file from disk without re-hashing it](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), so the check is the client's to make",
			"`fuzf file get` checks against [the hash in fuz_forge's own metadata](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), so it catches damaged bytes and not a server that changes the bytes and the hash together; zap checks against its lock pin and `fuz tool install` against the signed manifest"
		]
	},
	{
		id: 'signing',
		name: 'Signing',
		shows: "A holder of the publisher's key signed the bytes, whichever server delivered them.",
		built: [
			"fuz checks a release's Ed25519 signature against the keys built into its binary, which [links verification only](https://github.com/fuzdev/fuz/blob/main/docs/signing.md#architecture), never the code that signs",
			"fuz's [verification flow](https://github.com/fuzdev/fuz/blob/main/docs/release_format.md#verification-flow) checks the manifest's signature before it downloads the tarball, then the tarball's hash and each binary's, and aborts on any failure",
			"fuz_forge's `fuzf tool publish` [signs an artifact with the publisher's key](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#signed-tool-artifacts), which the forge never holds"
		],
		limits: [
			'fuz has no published release to fetch: its docs list the hosted install channel as [not yet there](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#status)',
			'On a binary install of fuz the built-in key is the root: [trusting the first binary](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#trust-model) means trusting every later release that key signs',
			"fuz's install script checks no signature on a first binary: by default it compares a [SHA-512 digest from the same host](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#first-binary-bootstrap) that serves the bytes, which catches a corrupted download and not a compromised host",
			'fuz_forge has [no published release](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#installing-from-a-release), and the release install it documents checks a SHA-512 file, not a signature'
		]
	},
	{
		id: 'rebuilding',
		name: 'Reproducible builds',
		shows:
			'The binary is what the source builds: two builds of one commit come out the same, byte for byte.',
		built: [
			"gro's binary builds [the same, byte for byte](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#reproducible-builds), from a clean checkout of one commit with the same toolchain and cargo home, wherever the checkout is",
			"gro's CI builds one commit at two paths and compares the binaries, a row of the [oracle table](/coherence/oracles)",
			'fuz has `fuz artifact build --verify`, which [rebuilds and compares](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#cli-commands) the output hashes'
		],
		limits: [
			"gro's check [cannot see](https://github.com/fuzdev/gro/blob/main/crates/xtask/src/reproducible.rs) a build on another machine, with another toolchain or with another cargo home, so a pass in CI says nothing of a release's own bytes",
			"zap's lock says a build of gro is [not reproducible across machines](https://github.com/fuzdev/zap/blob/main/docs/lock.md#the-toolchain-pin), so its pin names one build",
			"fuz's `--verify` rebuilds on the same machine only, and fuz lists reproducible builds with attestations from outside rebuilders as [deferred](https://github.com/fuzdev/fuz/blob/main/docs/deferred_security.md#generic-hardening)"
		]
	},
	{
		id: 'log',
		name: 'Release log',
		shows:
			'The release is the one everyone else was shown, and its publisher has not withdrawn it.',
		built: [
			"fuz's [release log check](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md#what-it-adds) asks every configured witness for one signed, append-only list of releases, and requires the release to be a row of the newest with the same hashes, not revoked",
			"fuz's publish commands and fuz_forge's `fuzf tool publish`, given a log repository, [record the release](https://github.com/fuzdev/fuz/blob/main/docs/release_log.md#recording-a-release) in that list"
		],
		limits: [
			"fuz's check is [implemented and inactive by default](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md): no public release log exists, and fuz checks nothing unless `FUZ_RELEASE_LOG_URL` names one",
			"fuz's log [does not prevent a bad release](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md#limits): it makes one a public, permanent row, and a witness serving an old list hides a newer withdrawal from a machine that has not seen it",
			"The key that signs fuz's releases signs the log's head too, so the log alone [does not survive that key's compromise](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#key-compromise-response)"
		]
	}
];

/** The page's sections, each check's name by its anchor, for the sidebar. */
export const verify_sections: Record<string, string> = Object.fromEntries(
	checks.map((c) => [c.id, c.name])
);

/** Every mdz string in this page's data that carries a link, with its record, in page order. */
export const verify_entries = (): Array<EvidenceEntry> =>
	checks.flatMap((c) =>
		[...c.built, ...c.limits].map((content) => ({ record: `verify: ${c.id}`, content }))
	);
