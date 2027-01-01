# fuz

> fullstack · early · Rust

[fuz](https://github.com/fuzdev/fuz) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz

Listed below: 4 consumers, 1 dependency for development, 4 holds, 4 comparisons, 4 gate entries, 1 kept action, 1 moved rule, 5 values records, 16 verify lines.

In brief:

- Check: no package.json, so no check script
- Used by: cord, fuz_forge, zap, zzz
- Kept with a person: [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package)

## Its check script and CI

It has no `package.json`.

It is among the repos:

- with a Cargo workspace at the root

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/cross-contract.yml` runs on schedule (at 43 5 * * *), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`: Fuz
- `CLAUDE.md`: Fuz
- `CONTRIBUTING.md`: Contributing to Fuz
- `SECURITY.md`: Security Policy

In its docs directory:

- `docs/artifacts.md`: Artifacts
- `docs/crates.md`: Crates
- `docs/daemon_lifecycle.md`: Daemon Lifecycle
- `docs/deferred_security.md`: Deferred Security
- `docs/deferred.md`: Deferred Items
- `docs/fuz_home.md`: FUZ_HOME
- `docs/fuzi.md`: fuzi
- `docs/platform_support.md`: Platform Support
- `docs/release_format.md`: Release Format
- `docs/release_log_check.md`: Release Log Check
- `docs/release_log.md`: Release Log
- `docs/release_workflow.md`: Release Workflow
- `docs/security-model.md`: Security Model
- `docs/sidecars.md`: Sidecars
- `docs/signing.md`: Signing
- `docs/storage_backends.md`: Storage Backends
- `docs/testing.md`: Testing

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [cord](https://docs.fuz.dev/projects/cord): runtime, in Cargo.toml (path), through fuz_actions, fuz_auth, fuz_cell, fuz_crypto, fuz_db, fuz_fact, fuz_fact_serving, fuz_http, fuz_realtime, fuz_sys
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): runtime, in Cargo.toml (path), through fuz_actions, fuz_artifact, fuz_auth, fuz_cell, fuz_cell_actions, fuz_crypto, fuz_db, fuz_db_admin, fuz_fact, fuz_fact_serving, fuz_http, fuz_realtime, fuz_release, fuz_sign, fuz_storage, fuz_sys
- [zap](https://docs.fuz.dev/projects/zap): runtime, in Cargo.toml (path), through fuz_eval
- [zzz](https://docs.fuz.dev/projects/zzz): runtime, in Cargo.toml (path), through fuz_actions, fuz_auth, fuz_db, fuz_http, fuz_pty, fuz_realtime, fuz_sys

## What it uses

- only for development or a build: pglet

## What it declares from outside the stack

- runtime, in Cargo.toml: argh, argon2, axum, base64, blake3, bytes, deadpool-postgres, ed25519-dalek, flate2, futures, futures-util, getrandom, graviola, hex, hmac, http-body-util, hyper, hyper-util, libc, lru, nix, notify, parking_lot, postcard, rand, reqwest, rustls, rustls-graviola, semver, serde, serde_json, sha1, sha2, subtle, tar, tempfile, thiserror, time, tokio, tokio-postgres, tokio-tungstenite, tokio-util, tower, tower-http, tracing, tracing-appender, tracing-subscriber, tungstenite, url, uuid, zeroize

## Holds that name it

- [Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool) (in places), for the failure "Two copies drift apart"
- [Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool) (in places), for the failure "Green but wrong"
- [Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool) (in places), for the failure "A gate stops gating"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"

## Comparisons that name it

- [fuz's reader of npm versions and ranges against The semver and npm-package-arg that npm bundles](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-reader-of-npm-versions-and-ranges-against-the-semver-and-npm-package-arg-that-npm-bundles) (reference): A committed table records what npm's own code says of each version, range and dependency spec, the Rust tests hold the reader to the table, and CI makes the table again under a pinned npm and fails on a difference. Runs: every change, the reader against the table; CI, the table against npm. [what is compared](https://github.com/fuzdev/fuz/blob/main/scripts/semver-diff/README.md#what-is-compared)
- [fuz's package installer against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-installer-against-npm) (reference): From one lockfile, what it installs must be a superset of what npm installs, with matching links. Runs: CI, on glibc; on demand, on musl, in a container. [installer gate](https://github.com/fuzdev/fuz/blob/main/scripts/fuzi-gate/README.md#what-it-asserts-per-fixture-both-libcs)
- [fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust) (twin): Shared suites run against each over HTTP, WebSocket and SSE, and a parity project runs both at once and compares their schemas, action manifests and conformance answers. Runs: scheduled, nightly, in fuz's CI; on demand, one database swapped between the two, and both live on it. [cross-backend tests](https://github.com/fuzdev/fuz_app/blob/main/src/test/CLAUDE.md#cross-backend-self-tests-srctestcross_backend)
- [fuz's package resolver against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-resolver-against-npm) (reference): Each project is resolved by both over one frozen snapshot of registry metadata, and every difference between the two graphs must be a named, intended one. Runs: on demand. [resolution gate](https://github.com/fuzdev/fuz/blob/main/scripts/fuzi-resolve-gate/README.md#fuzi-resolution-gate)

## Gates

- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites) (every change): A suite that passes by skipping: a program a test needs is missing, a database suite is left off the CI list, or a test file is in no test binary. Where: zap and fuz for programs, and the release audit for the lists and files of fuz, fuz_forge, cord and zzz.
- [Mutation gate](https://docs.fuz.dev/coherence/gates#gate-mutation-gate) (CI): A test that passes whether or not the code is right. Where: fuz's install script.
- fuz, by the classes of repos above: [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change)

## Actions kept with a person

- [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package) (dry run by default, written rule): The release scripts of tsv, pglet and blake3 change nothing without an explicit flag, which a session could pass. The publish task of gro, the release task of fuz_forge and the xtask publish of fuz have no such default.

## Rules that moved down

- [Look up the home directory one way](https://docs.fuz.dev/coherence/moved#moved-look-up-the-home-directory-one-way) became: One hardened function, and in fuz and fuz_forge a lint that refuses the standard one. A direct read of the variable is still only a rule.

## Values

The order fuz states its priorities in, highest first ([fuz's values](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy)):

1. security
2. performance: fast startup, minimal overhead, efficient IPC

- Passes the question of security: fuz's [values and policy](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy), where security comes first, then performance, and as little information as possible is leaked
- Passes the question of performance: fuz's [daemon](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#scope), where a long-running workload is tied to client demand and one watcher serves many clients
- Passes the question of ownership: fuz's [values and policy](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy), where infrastructure is something a person can own, works offline, and keeps sensitive data in local files, and the code is 0BSD-licensed
- Cited for how a claim is made: fuz's [policy](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy) to measure rather than guess, and to say planned when a thing is not built

From the [values](https://docs.fuz.dev/values) page.

## What a reader can verify

- Where it is built, [content addressing](https://docs.fuz.dev/verify#addressing): fuz names a built artifact by the [hash of its binaries](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#two-hashes)
- Where it is built, [content addressing](https://docs.fuz.dev/verify#addressing): fuz [re-hashes an artifact's binary](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#build-and-verification) against its recorded hash before switching to the artifact, and `fuz artifact verify` runs the same check on request
- What it leaves out, [content addressing](https://docs.fuz.dev/verify#addressing): fuz's re-hash compares against a hash stored beside the binary, so it [detects corruption and accidental change](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#build-and-verification), not an attacker who runs as the same user and rewrites both
- What it leaves out, [content addressing](https://docs.fuz.dev/verify#addressing): `fuzf file get` checks against [the hash in fuz_forge's own metadata](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), so it catches damaged bytes and not a server that changes the bytes and the hash together; zap checks against its lock pin and `fuz tool install` against the signed manifest
- Where it is built, [signing](https://docs.fuz.dev/verify#signing): fuz checks a release's Ed25519 signature against the keys built into its binary, which [links verification only](https://github.com/fuzdev/fuz/blob/main/docs/signing.md#architecture), never the code that signs
- Where it is built, [signing](https://docs.fuz.dev/verify#signing): fuz's [verification flow](https://github.com/fuzdev/fuz/blob/main/docs/release_format.md#verification-flow) checks the manifest's signature before it downloads the tarball, then the tarball's hash and each binary's, and aborts on any failure
- What it leaves out, [signing](https://docs.fuz.dev/verify#signing): fuz has no published release to fetch: its docs list the hosted install channel as [not yet there](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#status)
- What it leaves out, [signing](https://docs.fuz.dev/verify#signing): On a binary install of fuz the built-in key is the root: [trusting the first binary](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#trust-model) means trusting every later release that key signs
- What it leaves out, [signing](https://docs.fuz.dev/verify#signing): fuz's install script checks no signature on a first binary: by default it compares a [SHA-512 digest from the same host](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#first-binary-bootstrap) that serves the bytes, which catches a corrupted download and not a compromised host
- Where it is built, [reproducible builds](https://docs.fuz.dev/verify#rebuilding): fuz has `fuz artifact build --verify`, which [rebuilds and compares](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#cli-commands) the output hashes
- What it leaves out, [reproducible builds](https://docs.fuz.dev/verify#rebuilding): fuz's `--verify` rebuilds on the same machine only, and fuz lists reproducible builds with attestations from outside rebuilders as [deferred](https://github.com/fuzdev/fuz/blob/main/docs/deferred_security.md#generic-hardening)
- Where it is built, [release log](https://docs.fuz.dev/verify#log): fuz's [release log check](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md#what-it-adds) asks every configured witness for one signed, append-only list of releases, and requires the release to be a row of the newest with the same hashes, not revoked
- Where it is built, [release log](https://docs.fuz.dev/verify#log): The fuz repo's `cargo xtask publish` and fuz_forge's `fuzf tool publish`, given a log repository, [record the release](https://github.com/fuzdev/fuz/blob/main/docs/release_log.md#recording-a-release) in that list
- What it leaves out, [release log](https://docs.fuz.dev/verify#log): fuz's check is [implemented and inactive by default](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md): no public release log exists, and fuz checks nothing unless `FUZ_RELEASE_LOG_URL` names one
- What it leaves out, [release log](https://docs.fuz.dev/verify#log): fuz's log [does not prevent a bad release](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md#limits): it makes one a public, permanent row, and a witness serving an old list hides a newer withdrawal from a machine that has not seen it
- What it leaves out, [release log](https://docs.fuz.dev/verify#log): The key that signs fuz's releases signs the log's head too, so the log alone [does not survive that key's compromise](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#key-compromise-response)

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - probed, has `cargo test --locked --workspace`: 1
  - probed, has `node scripts/semver-diff/gen.mjs`: 1
  - probed, has `git diff --exit-code -- crates/fuz_npm/tests/semver/`: 1
  - probed, has `scripts/fuzi-gate.sh --glibc-only`: 2
  - probed, lacks `test:cross`: 3
  - probed, has `cargo xtask check-release`: 4
- `.github/workflows/cross-contract.yml`
  - cited: 5
  - probed, has `npm run test:cross:rust-spine-stub`: 3
  - probed, has `npm run test:cross:parity`: 3
- `CLAUDE.md`
  - cited at `#values-and-policy`: 6, 7, 8, 9
  - cited at `#scope`: 10
  - cited at `#status`: 4
  - probed, has `cargo xtask check-release`: 11
  - probed, has `the hosted install channel (nothing published to fetch)`: 4
- `crates/fuz_audit/src/test_targets.rs`
  - probed, has `.github/workflows/check.yml`: 12
- `crates/fuz_npm/tests/semver_diff.rs`
  - probed, exists: 1
- `crates/fuz_npm/tests/semver/expected.json`
  - probed, exists: 1
- `crates/fuz/src/build.rs`
  - probed, has `fn verify_reproducibility`: 13
- `crates/fuz/tests/required_programs.rs`
  - probed, has `the_mkfifo_the_fifo_tests_run_is_installed`: 12
- `crates/xtask/src/check_release.rs`
  - probed, has `extra_forbidden: &["fuz_sign"]`: 4
- `crates/xtask/tests/db_suite_lists.rs`
  - probed, has `.github/workflows/check.yml`: 12
- `docs/artifacts.md`
  - cited at `#two-hashes`: 14
  - cited at `#build-and-verification`: 14
  - cited at `#cli-commands`: 13
- `docs/deferred_security.md`
  - cited at `#generic-hardening`: 13
  - probed, has `Reproducible builds + rebuilder attestations`: 13
- `docs/release_format.md`
  - cited at `#verification-flow`: 4
- `docs/release_log_check.md`
  - cited: 15
  - cited at `#what-it-adds`: 15
  - cited at `#limits`: 15
  - probed, has `Status: implemented, inactive by default`: 15
- `docs/release_log.md`
  - cited at `#recording-a-release`: 15
- `docs/security-model.md`
  - cited at `#trust-model`: 4
  - cited at `#first-binary-bootstrap`: 4
  - cited at `#key-compromise-response`: 15
- `docs/signing.md`
  - cited at `#architecture`: 4
- `scripts/fuzi-gate.sh`
  - probed, exists: 2
- `scripts/fuzi-gate/Dockerfile.musl`
  - probed, exists: 2
- `scripts/fuzi-gate/README.md`
  - cited at `#what-it-asserts-per-fixture-both-libcs`: 2
- `scripts/fuzi-resolve-gate/README.md`
  - cited at `#fuzi-resolution-gate`: 16
- `scripts/fuzi-resolve-gate/run.mjs`
  - probed, exists: 16
- `scripts/install-test/README.md`
  - cited at `#mutation-gate`: 17, 18
  - cited at `#run`: 19
- `scripts/install.sh`
  - probed, has `` the `.sha512` sidecar beside the binary, on the same host ``: 4
- `scripts/semver-diff/README.md`
  - cited at `#what-is-compared`: 1
- any CI workflow
  - probed, lacks `musl`: 2
  - probed, lacks `test:cross:swap`: 3
  - probed, lacks `test:cross:both-live`: 3
  - probed, lacks `fuzi-resolve-gate`: 16
  - probed, has `cargo xtask check-release`: 11
  - probed, has `cargo test`: 12
  - probed, has `scripts/install-test-mutants.sh`: 18

Records:

1. [Oracles in use: fuz's reader of npm versions and ranges against The semver and npm-package-arg that npm bundles](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-reader-of-npm-versions-and-ranges-against-the-semver-and-npm-package-arg-that-npm-bundles)
2. [Oracles in use: fuz's package installer against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-installer-against-npm)
3. [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
4. [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
5. [Two copies drift apart, Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool)
6. [The values, on how a claim is made](https://docs.fuz.dev/values)
7. [Security, a decision that passes it](https://docs.fuz.dev/values#security)
8. [Ownership, a decision that passes it](https://docs.fuz.dev/values#ownership)
9. [The order fuz states](https://docs.fuz.dev/values#orders)
10. [Performance, a decision that passes it](https://docs.fuz.dev/values#performance)
11. [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
12. [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
13. [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
14. [What a reader can verify: Content addressing](https://docs.fuz.dev/verify#addressing)
15. [What a reader can verify: Release log](https://docs.fuz.dev/verify#log)
16. [Oracles in use: fuz's package resolver against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-resolver-against-npm)
17. [Green but wrong, Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool)
18. [Gates: Mutation gate](https://docs.fuz.dev/coherence/gates#gate-mutation-gate)
19. [A gate stops gating, Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool)
