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
export const claims_checked = '2026-11-19';

/** Whether the maintainer has checked this page's claims. */
export const reviewed: boolean = false;

/** Who wrote the page and its data. */
export const written_by = 'Claude Opus 5.5';

/** The page's opening. */
export const intro =
	"What a reader can check about what the stack publishes without taking the publisher's word, each check with where it is built and what it leaves out.";

/** Signing and the release log build on content addressing; reproducible builds stand apart. */
export const checks: Array<VerificationCheck> = [
	{
		id: 'addressing',
		name: 'Content addressing',
		shows:
			'The bytes in hand are the bytes that were named. An artifact is identified by the BLAKE3 hash of its content, so a changed artifact no longer matches its name.',
		built: [
			'fuz names a built artifact by the [hash of its binaries](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#two-hashes)',
			'fuz [re-hashes the binaries](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#build-and-verification) before every switch to an artifact, and `fuz artifact verify` runs the same check on request',
			"fuz_forge's file store takes a file's BLAKE3 hash as its [address and only digest](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), and `fuzf file get` checks the bytes it receives against it",
			'zap pins each fetched file, build source and apt key by the [BLAKE3 of the fetched bytes](https://github.com/fuzdev/zap/blob/main/docs/lock.md#two-kinds-of-fetched-content)'
		],
		limits: [
			"fuz_forge's server [streams a file from disk without re-hashing it](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), so the check is the client's to make"
		]
	},
	{
		id: 'signing',
		name: 'Signing',
		shows: "The bytes came from a holder of the publisher's key, whichever server delivered them.",
		built: [
			"fuz checks a release's Ed25519 signature against keys built into the binary, and the installing side [links verification only](https://github.com/fuzdev/fuz/blob/main/docs/signing.md#architecture), never the code that signs",
			"fuz's [verification flow](https://github.com/fuzdev/fuz/blob/main/docs/release_format.md#verification-flow) checks the manifest's signature before any release bytes are fetched, then the hash of the tarball and of each binary, and stops at the first failure",
			"fuz_forge's `fuzf tool publish` [signs an artifact with the publisher's key](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#signed-tool-artifacts), which the forge never holds"
		],
		limits: [
			"fuz's docs list the hosted install channel as [not yet there](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#status): nothing is published to fetch",
			'On a binary install the built-in key is the root: [trusting the first binary](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#trust-model) means trusting every later release that key signs',
			'fuz_forge has [no published release](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#installing-from-a-release), and the install it documents checks a SHA-512 file, not a signature'
		]
	},
	{
		id: 'rebuilding',
		name: 'Reproducible builds',
		shows:
			'The binary is what the source builds: two builds of one commit come out the same, byte for byte.',
		built: [
			"gro's snapshot build is [reproducible](https://github.com/fuzdev/gro/blob/main/README.md#develop) from any path, given the same toolchain and cargo home",
			"The comparison that holds gro's build in CI is a row of the [oracle table](/coherence/oracles)",
			'fuz has `fuz artifact build --verify`, which [rebuilds and compares](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#cli-commands) the output hashes'
		],
		limits: [
			'fuz lists reproducible builds with attestations from outside rebuilders as [deferred](https://github.com/fuzdev/fuz/blob/main/docs/deferred_security.md#generic-hardening)',
			"zap's lock says a build of gro is [not reproducible across machines](https://github.com/fuzdev/zap/blob/main/docs/lock.md#the-toolchain-pin), so its pin names one build"
		]
	},
	{
		id: 'log',
		name: 'Release log',
		shows:
			'The release is the one everyone else was shown, and its publisher has not withdrawn it.',
		built: [
			"fuz's [release log check](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md#what-it-adds) reads one signed, append-only list of releases from every configured witness, and requires the release to be a row of it with the same hashes, not revoked",
			'Publishing with a log repository named [records the release](https://github.com/fuzdev/fuz/blob/main/docs/release_log.md#recording-a-release) in that list'
		],
		limits: [
			'The check is [implemented and inactive by default](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md): no public release log exists, and nothing happens unless the address of one is set',
			'Its [limits](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md#limits): a bad release becomes public and permanent and is not prevented, and a witness serving an old list hides a newer withdrawal'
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
