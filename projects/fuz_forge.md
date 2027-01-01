# fuz_forge

> dev apps · early · Rust, Svelte

[fuz_forge](https://github.com/fuzdev/fuz_forge) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_forge

Listed below: 1 dependency, 12 more for development, 1 opening paragraph, 5 holds, 1 comparison, 8 gate entries, 1 kept action, 1 moved rule, 2 values records, 6 verify lines.

In brief:

- Check: `npm run check`, which its `CLAUDE.md` comments: typecheck, the `unit` and `db` tests, the gen and format checks
- Used by: no stack repo declares a dependency on it
- Kept with a person: [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package)

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `npm run check`: typecheck, the `unit` and `db` tests, the gen and format checks (line 37)

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --build
- with a CI step, on a push or a pull request, that runs gro's check with --lint
- with a Cargo workspace at the root

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/cross-backend.yml` runs on schedule (at 57 6 * * *), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz
- `SECURITY.md`: Security Policy

In its docs directory:

- `docs/auth_walkthrough.md`: Auth Walkthrough Checklist
- `docs/deploy.md`: Deploy
- `docs/distribution.md`: Distribution
- `docs/forge.md`: Forge

For one directory:

- `src/test/CLAUDE.md`: Test Infrastructure

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What it uses

- [fuz](https://docs.fuz.dev/projects/fuz): runtime, in Cargo.toml (path), through fuz_actions, fuz_artifact, fuz_auth, fuz_cell, fuz_cell_actions, fuz_crypto, fuz_db, fuz_db_admin, fuz_fact, fuz_fact_serving, fuz_http, fuz_realtime, fuz_release, fuz_sign, fuz_storage, fuz_sys
- only for development or a build: blake3, fuz_app, fuz_code, fuz_css, fuz_schema, fuz_ui, fuz_util, gro, mdz, pglet, svelte-docinfo, zap

## What it declares from outside the stack

- runtime, in Cargo.toml: argh, axum, base64, deadpool-postgres, futures, futures-util, reqwest, serde, serde_json, subtle, thiserror, time, tokio, tokio-postgres, tokio-util, tracing, url, uuid
- peer, in package.json: @sveltejs/kit, svelte

## In the opening of the coherence section

The written rule is that work stays uncommitted until it is reviewed, and that commits that have landed are [reviewed again](https://docs.fuz.dev/skills/grimoire#work-loop), by agents when asked and by the maintainer. Two of the stack's projects show what there is to read: zzz's [projects view](https://github.com/fuzdev/zzz/blob/main/docs/projects.md#projects) shows each registered repo's uncommitted counts and its distance from origin, and fuz_forge [shows the commit log and single-commit diffs](https://github.com/fuzdev/fuz_forge/blob/main/docs/forge.md#initial-focus) of one hosted repo at a time, to a reader and not as a code-review workflow.

## Holds that name it

- [Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool) (in places), for the failure "Two copies drift apart"
- [Person: Review after landing](https://docs.fuz.dev/coherence/checks#green-person) (in places), for the failure "Green but wrong"
- [Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool) (in places), for the failure "A gate stops gating"
- [Written: Mark built from designed](https://docs.fuz.dev/coherence/claims#stale-written) (in places), for the failure "A stale statement is trusted"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"

## Comparisons that name it

- [fuz_forge server, TypeScript against Its Rust server](https://docs.fuz.dev/coherence/oracles#oracle-fuz_forge-server-typescript-against-its-rust-server) (twin): Both unit suites assert against shared case tables, shared suites run against each server over the wire, and a parity project runs both at once and compares their schemas, action manifests and answers. Runs: every change, shared case tables; scheduled, suites against each server, then the parity project on PostgreSQL, nightly. [parity fixtures](https://github.com/fuzdev/fuz_forge/blob/main/src/test/CLAUDE.md#parity-fixtures-fixturesparity)

## Gates

- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites) (every change): A suite that passes by skipping: a program a test needs is missing, a database suite is left off the CI list, or a test file is in no test binary. Where: zap and fuz for programs, and the release audit for the lists and files of fuz, fuz_forge, cord and zzz.
- fuz_forge, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

## Actions kept with a person

- [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package) (dry run by default, written rule): The release scripts of tsv, pglet and blake3 change nothing without an explicit flag, which a session could pass. The publish task of gro, the release task of fuz_forge and the xtask publish of fuz have no such default.

## Rules that moved down

- [Look up the home directory one way](https://docs.fuz.dev/coherence/moved#moved-look-up-the-home-directory-one-way) became: One hardened function, and in fuz and fuz_forge a lint that refuses the standard one. A direct read of the variable is still only a rule.

## Values

- A decision: correctness over simplicity. A TypeScript server kept as the reference twin of the Rust one, the two held to wire parity, documented divergences aside, by a cross-backend harness and shared fixtures. Cost: Two servers to keep in step. [overview](https://github.com/fuzdev/fuz_forge/blob/main/CLAUDE.md#overview)
- Where the stack falls short of security: fuz_forge's [README](https://github.com/fuzdev/fuz_forge/blob/main/README.md) says its security is not ready to be trusted

From the [values](https://docs.fuz.dev/values) page.

## What a reader can verify

- Where it is built, [content addressing](https://docs.fuz.dev/verify#addressing): fuz_forge's file store uses a file's BLAKE3 hash as its [address and only digest](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), and `fuzf file get` checks the bytes it receives against it
- What it leaves out, [content addressing](https://docs.fuz.dev/verify#addressing): fuz_forge's Rust server [streams a file from disk without re-hashing it](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), so the check is the client's to make
- What it leaves out, [content addressing](https://docs.fuz.dev/verify#addressing): `fuzf file get` checks against [the hash in fuz_forge's own metadata](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), so it catches damaged bytes and not a server that changes the bytes and the hash together; zap checks against its lock pin and `fuz tool install` against the signed manifest
- Where it is built, [signing](https://docs.fuz.dev/verify#signing): fuz_forge's `fuzf tool publish` [signs an artifact with the publisher's key](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#signed-tool-artifacts), which the forge never holds
- What it leaves out, [signing](https://docs.fuz.dev/verify#signing): fuz_forge has [no published release](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#installing-from-a-release), and the release install it documents checks a SHA-512 file, not a signature
- Where it is built, [release log](https://docs.fuz.dev/verify#log): The fuz repo's `cargo xtask publish` and fuz_forge's `fuzf tool publish`, given a log repository, [record the release](https://github.com/fuzdev/fuz/blob/main/docs/release_log.md#recording-a-release) in that list

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - probed, has `cargo test --locked --workspace`: 1
  - probed, has `gro check`: 1
  - probed, lacks `test:cross`: 1
- `.github/workflows/cross-backend.yml`
  - probed, has `npm run test:cross`: 1
  - probed, has `npm run test:cross:parity`: 1
- `CLAUDE.md`
  - cited at `#overview`: 2
  - probed, has `cargo xtask check-release`: 3
- `crates/fuz_forge_server/tests/parity_fixture_census.rs`
  - probed, exists: 1
- `docs/distribution.md`
  - cited at `#file-store-contract`: 4
  - cited at `#signed-tool-artifacts`: 5
  - cited at `#installing-from-a-release`: 5
  - probed, has `streams a disk-backed file without re-hashing it`: 4
  - probed, has `No release is published yet`: 5
  - probed, has `sha512sum -c fuzf-linux-x86_64.sha512`: 5
- `docs/forge.md`
  - cited at `#initial-focus`: 6, 7
  - cited at `#not-built`: 7, 8
- `package.json`
  - probed, the `check` script has `gro check`: 1
  - probed, has `--project cross_backend_ts_node --project cross_backend_rust`: 1
  - probed, has `"test:cross:parity"`: 1
- `README.md`
  - cited: 9
  - probed, has `its security is not ready to be trusted`: 9
- `src/test/CLAUDE.md`
  - cited at `#parity-fixtures-fixturesparity`: 1
- `src/test/fixtures/parity/load.ts`
  - probed, exists: 1
- `src/test/fixtures/parity/parity_fixtures.meta.test.ts`
  - probed, exists: 1
- `vite.config.ts`
  - probed, has `'cross_backend_parity'`: 1
- any CI workflow
  - probed, has `cargo xtask check-release`: 3, 10

Records:

1. [Oracles in use: fuz_forge server, TypeScript against Its Rust server](https://docs.fuz.dev/coherence/oracles#oracle-fuz_forge-server-typescript-against-its-rust-server)
2. [A decision of fuz_forge: correctness over simplicity](https://docs.fuz.dev/values#decisions)
3. [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
4. [What a reader can verify: Content addressing](https://docs.fuz.dev/verify#addressing)
5. [What a reader can verify: Signing](https://docs.fuz.dev/verify#signing)
6. [The opening of the coherence section](https://docs.fuz.dev/coherence)
7. [Green but wrong, Person: Review after landing](https://docs.fuz.dev/coherence/checks#green-person)
8. [A stale statement is trusted, Written: Mark built from designed](https://docs.fuz.dev/coherence/claims#stale-written)
9. [Security, where the stack falls short](https://docs.fuz.dev/values#security)
10. [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
