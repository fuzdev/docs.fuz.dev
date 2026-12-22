# fuz

> fullstack · early · Rust

[fuz](https://github.com/fuzdev/fuz) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-20, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz

Listed below: 4 consumers, 1 dependency for development, 4 holds, 4 comparisons, 4 gate entries, 1 kept action, 1 moved rule, 3 values records, 16 verify lines.

In brief:

- Check: no package.json, so no check script
- Used by: cord, fuz_forge, zap, zzz
- Kept with a person: [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package)

## Its check script and CI

It has no `package.json`.

It is among the repos with a Cargo workspace at the root.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/cross-contract.yml` runs on schedule (at 43 5 * * *), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [cord](https://docs.fuz.dev/projects/cord): runtime, in Cargo.toml (path), through fuz_actions, fuz_auth, fuz_cell, fuz_crypto, fuz_db, fuz_fact, fuz_fact_serving, fuz_http, fuz_realtime, fuz_sys
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): runtime, in Cargo.toml (path), through fuz_actions, fuz_artifact, fuz_auth, fuz_cell, fuz_cell_actions, fuz_crypto, fuz_db, fuz_db_admin, fuz_fact, fuz_fact_serving, fuz_http, fuz_realtime, fuz_release, fuz_sign, fuz_storage, fuz_sys
- [zap](https://docs.fuz.dev/projects/zap): runtime, in Cargo.toml (path), through fuz_eval
- [zzz](https://docs.fuz.dev/projects/zzz): runtime, in Cargo.toml (path), through fuz_actions, fuz_auth, fuz_db, fuz_http, fuz_pty, fuz_realtime, fuz_sys

## What it uses

- [pglet](https://docs.fuz.dev/projects/pglet): dev, in Cargo.toml (path), through pglet, pglet_server

## What it declares from outside the stack

- runtime, in Cargo.toml: argh, argon2, axum, base64, blake3, bytes, deadpool-postgres, ed25519-dalek, flate2, futures, futures-util, getrandom, graviola, hex, hmac, hyper, hyper-util, libc, lru, nix, notify, parking_lot, postcard, rand, reqwest, rustls, rustls-graviola, semver, serde, serde_json, sha1, sha2, subtle, tar, tempfile, thiserror, time, tokio, tokio-postgres, tokio-util, tower, tower-http, tracing, tracing-appender, tracing-subscriber, tungstenite, url, uuid, zeroize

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

- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. fuz is among the repos with a Cargo workspace at the root.
- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites) (every change): A suite that passes by skipping: a program a test needs is missing, or a database suite is left off the CI list. Where: zap and fuz for programs, and fuz, fuz_forge and cord for the CI list.
- [Mutation gate](https://docs.fuz.dev/coherence/gates#gate-mutation-gate) (CI): A test that passes whether or not the code is right. Where: fuz's install script.

## Actions kept with a person

- [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package) (dry run by default, written rule): The release scripts of tsv, pglet and blake3 change nothing without an explicit flag, which a session could pass. The publish task of gro, the release task of fuz_forge and the xtask publish of fuz have no such default.

## Rules that moved down

- [Look up the home directory one way](https://docs.fuz.dev/coherence/moved#moved-look-up-the-home-directory-one-way) became: One hardened function, and in fuz and fuz_forge a lint that refuses the standard one. A direct read of the variable is still only a rule.

## Values

The order fuz states its priorities in, highest first ([fuz's values](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy)):

1. security
2. performance

- Passes the question of security: fuz's [values and policy](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy), where security comes first, then performance
- Cited for how a claim is made: fuz's [policy](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy) to say planned when a thing is not built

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

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`.github/workflows/cross-contract.yml`](https://github.com/fuzdev/fuz/blob/main/.github/workflows/cross-contract.yml), by [Two copies drift apart, Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool)
- cited: [`CLAUDE.md#values-and-policy`](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#values-and-policy), by [The values, on how a claim is made](https://docs.fuz.dev/values); [Security, a decision that passes it](https://docs.fuz.dev/values#security); [The order fuz states](https://docs.fuz.dev/values#orders)
- cited: [`CLAUDE.md#status`](https://github.com/fuzdev/fuz/blob/main/CLAUDE.md#status), by [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
- cited: [`docs/artifacts.md#two-hashes`](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#two-hashes), by [What a reader can verify: Content addressing](https://docs.fuz.dev/verify#addressing)
- cited: [`docs/artifacts.md#build-and-verification`](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#build-and-verification), by [What a reader can verify: Content addressing](https://docs.fuz.dev/verify#addressing)
- cited: [`docs/artifacts.md#cli-commands`](https://github.com/fuzdev/fuz/blob/main/docs/artifacts.md#cli-commands), by [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
- cited: [`docs/deferred_security.md#generic-hardening`](https://github.com/fuzdev/fuz/blob/main/docs/deferred_security.md#generic-hardening), by [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
- cited: [`docs/release_format.md#verification-flow`](https://github.com/fuzdev/fuz/blob/main/docs/release_format.md#verification-flow), by [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
- cited: [`docs/release_log_check.md`](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md), by [What a reader can verify: Release log](https://docs.fuz.dev/verify#log)
- cited: [`docs/release_log_check.md#what-it-adds`](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md#what-it-adds), by [What a reader can verify: Release log](https://docs.fuz.dev/verify#log)
- cited: [`docs/release_log_check.md#limits`](https://github.com/fuzdev/fuz/blob/main/docs/release_log_check.md#limits), by [What a reader can verify: Release log](https://docs.fuz.dev/verify#log)
- cited: [`docs/release_log.md#recording-a-release`](https://github.com/fuzdev/fuz/blob/main/docs/release_log.md#recording-a-release), by [What a reader can verify: Release log](https://docs.fuz.dev/verify#log)
- cited: [`docs/security-model.md#trust-model`](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#trust-model), by [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
- cited: [`docs/security-model.md#first-binary-bootstrap`](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#first-binary-bootstrap), by [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
- cited: [`docs/security-model.md#key-compromise-response`](https://github.com/fuzdev/fuz/blob/main/docs/security-model.md#key-compromise-response), by [What a reader can verify: Release log](https://docs.fuz.dev/verify#log)
- cited: [`docs/signing.md#architecture`](https://github.com/fuzdev/fuz/blob/main/docs/signing.md#architecture), by [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
- cited: [`scripts/fuzi-gate/README.md#what-it-asserts-per-fixture-both-libcs`](https://github.com/fuzdev/fuz/blob/main/scripts/fuzi-gate/README.md#what-it-asserts-per-fixture-both-libcs), by [Oracles in use: fuz's package installer against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-installer-against-npm)
- cited: [`scripts/fuzi-resolve-gate/README.md#fuzi-resolution-gate`](https://github.com/fuzdev/fuz/blob/main/scripts/fuzi-resolve-gate/README.md#fuzi-resolution-gate), by [Oracles in use: fuz's package resolver against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-resolver-against-npm)
- cited: [`scripts/install-test/README.md#mutation-gate`](https://github.com/fuzdev/fuz/blob/main/scripts/install-test/README.md#mutation-gate), by [Green but wrong, Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool); [Gates: Mutation gate](https://docs.fuz.dev/coherence/gates#gate-mutation-gate)
- cited: [`scripts/install-test/README.md#run`](https://github.com/fuzdev/fuz/blob/main/scripts/install-test/README.md#run), by [A gate stops gating, Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool)
- cited: [`scripts/semver-diff/README.md#what-is-compared`](https://github.com/fuzdev/fuz/blob/main/scripts/semver-diff/README.md#what-is-compared), by [Oracles in use: fuz's reader of npm versions and ranges against The semver and npm-package-arg that npm bundles](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-reader-of-npm-versions-and-ranges-against-the-semver-and-npm-package-arg-that-npm-bundles)
- probed: fuz/crates/fuz_npm/tests/semver_diff.rs exists, by [Oracles in use: fuz's reader of npm versions and ranges against The semver and npm-package-arg that npm bundles](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-reader-of-npm-versions-and-ranges-against-the-semver-and-npm-package-arg-that-npm-bundles)
- probed: fuz/crates/fuz_npm/tests/semver/expected.json exists, by [Oracles in use: fuz's reader of npm versions and ranges against The semver and npm-package-arg that npm bundles](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-reader-of-npm-versions-and-ranges-against-the-semver-and-npm-package-arg-that-npm-bundles)
- probed: fuz's check.yml has cargo test --locked --workspace, by [Oracles in use: fuz's reader of npm versions and ranges against The semver and npm-package-arg that npm bundles](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-reader-of-npm-versions-and-ranges-against-the-semver-and-npm-package-arg-that-npm-bundles)
- probed: fuz's check.yml has node scripts/semver-diff/gen.mjs, by [Oracles in use: fuz's reader of npm versions and ranges against The semver and npm-package-arg that npm bundles](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-reader-of-npm-versions-and-ranges-against-the-semver-and-npm-package-arg-that-npm-bundles)
- probed: fuz's check.yml has git diff --exit-code -- crates/fuz_npm/tests/semver/, by [Oracles in use: fuz's reader of npm versions and ranges against The semver and npm-package-arg that npm bundles](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-reader-of-npm-versions-and-ranges-against-the-semver-and-npm-package-arg-that-npm-bundles)
- probed: fuz's check.yml has scripts/fuzi-gate.sh --glibc-only, by [Oracles in use: fuz's package installer against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-installer-against-npm)
- probed: fuz/scripts/fuzi-gate.sh exists, by [Oracles in use: fuz's package installer against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-installer-against-npm)
- probed: fuz/scripts/fuzi-gate/Dockerfile.musl exists, by [Oracles in use: fuz's package installer against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-installer-against-npm)
- probed: fuz's workflows lacks musl, by [Oracles in use: fuz's package installer against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-installer-against-npm)
- probed: fuz's cross-contract.yml has npm run test:cross:rust-spine-stub, by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz's cross-contract.yml has npm run test:cross:parity, by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz's check.yml lacks test:cross, by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz's workflows lacks test:cross:swap, by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz's workflows lacks test:cross:both-live, by [Oracles in use: fuz_app backend, TypeScript against The fuz spine crates, Rust](https://docs.fuz.dev/coherence/oracles#oracle-fuz_app-backend-typescript-against-the-fuz-spine-crates-rust)
- probed: fuz/scripts/fuzi-resolve-gate/run.mjs exists, by [Oracles in use: fuz's package resolver against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-resolver-against-npm)
- probed: fuz's workflows lacks fuzi-resolve-gate, by [Oracles in use: fuz's package resolver against npm](https://docs.fuz.dev/coherence/oracles#oracle-fuzs-package-resolver-against-npm)
- probed: fuz's workflows has cargo xtask check-release, by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
- probed: fuz/CLAUDE.md has cargo xtask check-release, by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
- probed: fuz's workflows has cargo test, by [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
- probed: fuz/crates/fuz/tests/required_programs.rs has the_mkfifo_the_fifo_tests_run_is_installed, by [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
- probed: fuz/crates/xtask/tests/db_suite_lists.rs has .github/workflows/check.yml, by [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
- probed: fuz's workflows has scripts/install-test-mutants.sh, by [Gates: Mutation gate](https://docs.fuz.dev/coherence/gates#gate-mutation-gate)
- probed: fuz/crates/xtask/src/check_release.rs has extra_forbidden: &["fuz_sign"], by [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
- probed: fuz's check.yml has cargo xtask check-release, by [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
- probed: fuz/CLAUDE.md has the hosted install channel (nothing published to fetch), by [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
- probed: fuz/scripts/install.sh has the `.sha512` sidecar beside the binary, on the same host, by [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
- probed: fuz/crates/fuz/src/build.rs has fn verify_reproducibility, by [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
- probed: fuz/docs/deferred_security.md has Reproducible builds + rebuilder attestations, by [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
- probed: fuz/docs/release_log_check.md has Status: implemented, inactive by default, by [What a reader can verify: Release log](https://docs.fuz.dev/verify#log)
