# zap

> native and data · early · TypeScript, Rust · https://zap.fuz.dev/

[zap](https://github.com/fuzdev/zap) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/zap

Listed below: 2 consumers for development, 1 dependency, 9 more for development, 1 opening paragraph, 2 holds, 1 comparison, 9 gate entries, 1 kept action, 1 values record, 4 verify lines.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, gen --check, format check (run before committing)
- Used by: 2 for development or a build
- Kept with a person: [Deploy a site or a server](https://docs.fuz.dev/coherence/actions#action-deploy-a-site-or-a-server)
- CI gap: [zap's CI](https://github.com/fuzdev/zap/blob/main/.github/workflows/check.yml) has no build of gro's runtime, so the tests that evaluate config through it are skipped there, by an explicit allowance

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, gen --check, format check (run before committing) (line 102, marked as the command to run before committing)

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint; with a Cargo workspace at the root.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [cord](https://docs.fuz.dev/projects/cord): dev, in package.json, through @fuzdev/zap
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): dev, in package.json, through @fuzdev/zap

## What it uses

- [fuz](https://docs.fuz.dev/projects/fuz): runtime, in Cargo.toml (path), through fuz_eval
- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_code
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/fuz_css
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): dev, in package.json, through @fuzdev/fuz_ui
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through svelte-docinfo

## What it declares from outside the stack

- runtime, in Cargo.toml: argh, blake3, nix, reqwest, ring, rustix, rustls, serde, serde_json, tempfile, thiserror, time, tokio

## In the opening of the coherence section

Agents write much of the Fuz stack's code. The READMEs of [fuz_app](https://github.com/fuzdev/fuz_app/blob/main/README.md) and [zap](https://github.com/fuzdev/zap/blob/main/README.md), among others, each disclose a codebase that is LLM-generated with uneven human review. This section lists the ways agent-written work goes wrong here, and what holds each one.

## Holds that name it

- [Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool) (in places), for the failure "A gate stops gating"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"

## Comparisons that name it

- [zap, working tree against zap, previous main build](https://docs.fuz.dev/coherence/oracles#oracle-zap-working-tree-against-zap-previous-main-build) (previous): Both binaries run against identical virtual machines and must report the same, which shows equivalence and not correctness. Runs: on demand. [differential harness](https://github.com/fuzdev/zap/blob/main/docs/differential.md#the-differential-harness)

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. zap is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. zap is among the repos whose check script runs gro's check.
- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. zap is among the repos with a Cargo workspace at the root.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. zap is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. zap is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. zap is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.
- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites) (every change): A suite that passes by skipping: a program a test needs is missing, or a database suite is left off the CI list. Where: zap and fuz for programs, and fuz, fuz_forge and cord for the CI list.

Where CI runs less than the local gate, or does not run:

- [zap's CI](https://github.com/fuzdev/zap/blob/main/.github/workflows/check.yml) has no build of gro's runtime, so the tests that evaluate config through it are skipped there, by an explicit allowance

## Actions kept with a person

- [Deploy a site or a server](https://docs.fuz.dev/coherence/actions#action-deploy-a-site-or-a-server) (dry run by default, written rule): The deploy task of gro, which deploys a site, has no dry default. A server deploy through zap changes nothing without an explicit flag and runs only a plan it has already previewed, which a session can do itself, so there the written rule is what holds.

## Values

- Passes the question of controllability: At run time: zap's [reviewed-plan rule](https://github.com/fuzdev/zap/blob/main/docs/concepts.md#a-wetrun-executes-only-the-plan-you-reviewed), where a wetrun executes only a plan zap printed as a preview or one whose hash the caller names

From the [values](https://docs.fuz.dev/values) page.

## What a reader can verify

- Where it is built, [content addressing](https://docs.fuz.dev/verify#addressing): zap pins each fetched file, build source and apt key by the [BLAKE3 of the fetched bytes](https://github.com/fuzdev/zap/blob/main/docs/lock.md#two-kinds-of-fetched-content)
- What it leaves out, [content addressing](https://docs.fuz.dev/verify#addressing): `fuzf file get` checks against [the hash in fuz_forge's own metadata](https://github.com/fuzdev/fuz_forge/blob/main/docs/distribution.md#file-store-contract), so it catches damaged bytes and not a server that changes the bytes and the hash together; zap checks against its lock pin and `fuz tool install` against the signed manifest
- What it leaves out, [content addressing](https://docs.fuz.dev/verify#addressing): zap mints a tracked pin from what its URL serves when the lock is written, and checks a signature first only for a `build` source that [declares `verify`](https://github.com/fuzdev/zap/blob/main/docs/lock.md#verification), so any other pin shows the bytes are unchanged since, not whose they were
- What it leaves out, [reproducible builds](https://docs.fuz.dev/verify#rebuilding): zap's lock says a build of gro is [not reproducible across machines](https://github.com/fuzdev/zap/blob/main/docs/lock.md#the-toolchain-pin), so its pin names one build

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`.github/workflows/check.yml`](https://github.com/fuzdev/zap/blob/main/.github/workflows/check.yml), by [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
- cited: [`docs/concepts.md#a-wetrun-executes-only-the-plan-you-reviewed`](https://github.com/fuzdev/zap/blob/main/docs/concepts.md#a-wetrun-executes-only-the-plan-you-reviewed), by [An unattended session does something irreversible, Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool); [Actions kept with a person: Deploy a site or a server](https://docs.fuz.dev/coherence/actions#action-deploy-a-site-or-a-server); [Controllability, a decision that passes it](https://docs.fuz.dev/values#controllability)
- cited: [`docs/concepts.md#dry-run-and-wetrun`](https://github.com/fuzdev/zap/blob/main/docs/concepts.md#dry-run-and-wetrun), by [Glossary: dry run and wetrun](https://docs.fuz.dev/glossary#dry-run)
- cited: [`docs/differential.md#the-differential-harness`](https://github.com/fuzdev/zap/blob/main/docs/differential.md#the-differential-harness), by [Oracles in use: zap, working tree against zap, previous main build](https://docs.fuz.dev/coherence/oracles#oracle-zap-working-tree-against-zap-previous-main-build)
- cited: [`docs/differential.md#reading-the-output`](https://github.com/fuzdev/zap/blob/main/docs/differential.md#reading-the-output), by [Oracles in use: zap, working tree against zap, previous main build](https://docs.fuz.dev/coherence/oracles#oracle-zap-working-tree-against-zap-previous-main-build)
- cited: [`docs/differential.md#intended-divergences`](https://github.com/fuzdev/zap/blob/main/docs/differential.md#intended-divergences), by [Oracles in use: zap, working tree against zap, previous main build](https://docs.fuz.dev/coherence/oracles#oracle-zap-working-tree-against-zap-previous-main-build)
- cited: [`docs/lock.md#two-kinds-of-fetched-content`](https://github.com/fuzdev/zap/blob/main/docs/lock.md#two-kinds-of-fetched-content), by [What a reader can verify: Content addressing](https://docs.fuz.dev/verify#addressing)
- cited: [`docs/lock.md#verification`](https://github.com/fuzdev/zap/blob/main/docs/lock.md#verification), by [What a reader can verify: Content addressing](https://docs.fuz.dev/verify#addressing)
- cited: [`docs/lock.md#the-toolchain-pin`](https://github.com/fuzdev/zap/blob/main/docs/lock.md#the-toolchain-pin), by [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
- cited: [`README.md`](https://github.com/fuzdev/zap/blob/main/README.md), by [The opening of the coherence section](https://docs.fuz.dev/coherence)
- probed: zap/crates/xtask/src/differential/mod.rs exists, by [Oracles in use: zap, working tree against zap, previous main build](https://docs.fuz.dev/coherence/oracles#oracle-zap-working-tree-against-zap-previous-main-build)
- probed: zap/crates/xtask/src/main.rs has differential, by [Oracles in use: zap, working tree against zap, previous main build](https://docs.fuz.dev/coherence/oracles#oracle-zap-working-tree-against-zap-previous-main-build)
- probed: zap's workflows lacks differential, by [Oracles in use: zap, working tree against zap, previous main build](https://docs.fuz.dev/coherence/oracles#oracle-zap-working-tree-against-zap-previous-main-build)
- probed: zap's workflows has cargo xtask check-release, by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
- probed: zap/CLAUDE.md has cargo xtask check-release, by [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
- probed: zap's workflows has cargo test, by [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
- probed: zap/crates/zap/tests/required_programs.rs has the_programs_the_gated_tests_run_are_installed, by [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
- probed: zap/docs/lock.md has A `build` source that declares `verify` (minisign) has its signature checked, by [What a reader can verify: Content addressing](https://docs.fuz.dev/verify#addressing)
- probed: zap/docs/lock.md has A build of gro is not reproducible across machines, by [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
