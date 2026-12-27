# zap

> native and data · early · TypeScript, Rust · https://zap.fuz.dev/

[zap](https://github.com/fuzdev/zap) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-27, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/zap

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

- `gro check`: typecheck, test, gen --check, format check (run before committing) (line 98, marked as the command to run before committing)

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --build
- with a CI step, on a push or a pull request, that runs gro's check with --lint
- with a Cargo workspace at the root

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`: zap ↯
- `CLAUDE.md`: zap ↯
- `CONTRIBUTING.md`: Contributing to Fuz
- `SECURITY.md`: Security Policy

In its docs directory:

- `docs/cli.md`: CLI reference
- `docs/comparison.md`: How Zap compares
- `docs/concepts.md`: Concepts
- `docs/configs.md`: Writing configs
- `docs/contributing.md`: Contributing
- `docs/deploy.md`: Deploy
- `docs/detection.md`: Detection
- `docs/differential.md`: The differential harness
- `docs/env.md`: Environment and secrets
- `docs/faq.md`: FAQ
- `docs/getting-started.md`: Getting started
- `docs/glossary.md`: Glossary
- `docs/install.md`: Install
- `docs/introduction.md`: Introduction
- `docs/lock.md`: The lock file and Zap's state
- `docs/recipes.md`: Recipes
- `docs/resources.md`: Resources
- `docs/security.md`: Security model
- `docs/stability.md`: What you can rely on
- `docs/targets.md`: Targets, SSH, and privilege
- `docs/testing.md`: Testing against real targets

For one directory:

- `crates/zap_core/CLAUDE.md`
- `crates/zap_types/CLAUDE.md`

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- only for development or a build: cord, fuz_forge

## What it uses

- [fuz](https://docs.fuz.dev/projects/fuz): runtime, in Cargo.toml (path), through fuz_eval
- only for development or a build: blake3, fuz_code, fuz_css, fuz_schema, fuz_ui, fuz_util, gro, mdz, svelte-docinfo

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

- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites) (every change): A suite that passes by skipping: a program a test needs is missing, a database suite is left off the CI list, or a test file is in no test binary. Where: zap and fuz for programs, and the release audit for the lists and files of fuz, fuz_forge, cord and zzz.
- zap, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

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

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - cited: 1
- `CLAUDE.md`
  - probed, has `cargo xtask check-release`: 2
- `crates/xtask/src/differential/mod.rs`
  - probed, exists: 3
- `crates/xtask/src/main.rs`
  - probed, has `differential`: 3
- `crates/zap/tests/required_programs.rs`
  - probed, has `the_programs_the_gated_tests_run_are_installed`: 4
- `docs/concepts.md`
  - cited at `#a-wetrun-executes-only-the-plan-you-reviewed`: 5, 6, 7
  - cited at `#dry-run-and-wetrun`: 8
- `docs/differential.md`
  - cited at `#the-differential-harness`: 3
  - cited at `#reading-the-output`: 3
  - cited at `#intended-divergences`: 3
- `docs/lock.md`
  - cited at `#two-kinds-of-fetched-content`: 9
  - cited at `#verification`: 9
  - cited at `#the-toolchain-pin`: 10
  - probed, has `` A `build` source that declares `verify` (minisign) has its signature checked ``: 9
  - probed, has `A build of gro is not reproducible across machines`: 10
- `README.md`
  - cited: 11
- any CI workflow
  - probed, lacks `differential`: 3
  - probed, has `cargo xtask check-release`: 2
  - probed, has `cargo test`: 4

Records:

1. [Gates: CI gaps](https://docs.fuz.dev/coherence/gates#gaps)
2. [Gates: Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit)
3. [Oracles in use: zap, working tree against zap, previous main build](https://docs.fuz.dev/coherence/oracles#oracle-zap-working-tree-against-zap-previous-main-build)
4. [Gates: Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites)
5. [An unattended session does something irreversible, Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool)
6. [Actions kept with a person: Deploy a site or a server](https://docs.fuz.dev/coherence/actions#action-deploy-a-site-or-a-server)
7. [Controllability, a decision that passes it](https://docs.fuz.dev/values#controllability)
8. [Glossary: dry run and wetrun](https://docs.fuz.dev/glossary#dry-run)
9. [What a reader can verify: Content addressing](https://docs.fuz.dev/verify#addressing)
10. [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
11. [The opening of the coherence section](https://docs.fuz.dev/coherence)
