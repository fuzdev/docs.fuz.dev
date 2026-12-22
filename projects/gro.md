# gro

> tooling · experimental · TypeScript, Rust

[gro](https://github.com/fuzdev/gro) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-20, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/gro

Listed below: 3 consumers, 17 more for development, 5 dependencies, 4 more for development, 11 holds, 4 comparisons, 10 gate entries, 3 kept actions, 1 moved rule, 11 values records, 5 verify lines.

In brief:

- Check: `./dist/gro.js check`, its `check` script
- Used by: fuz_blog, fuz_repos, fuz_ui; and 17 more for development or a build
- Kept with a person: [Push a tag, which starts a release in CI for tsv and gro](https://docs.fuz.dev/coherence/actions#action-push-a-tag-which-starts-a-release-in-ci-for-tsv-and-gro); [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package); [Deploy a site or a server](https://docs.fuz.dev/coherence/actions#action-deploy-a-site-or-a-server)
- CI gap: [zap's CI](https://github.com/fuzdev/zap/blob/main/.github/workflows/check.yml) has no build of gro's runtime, so the tests that evaluate config through it are skipped there, by an explicit allowance

## Its check script and CI

The `check` script of its `package.json`:

```
./dist/gro.js check
```

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint; with a Cargo workspace at the root.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/macos.yml` runs on push (branches main; paths .github/workflows/macos.yml, package-lock.json, src/lib/gro.ts, src/lib/gro_helpers.ts, src/lib/invoke.ts, src/lib/loader.ts, src/lib/spawn.ts, src/lib/internal/node_*.ts, src/lib/internal/run_task_run.ts, src/lib/internal/spawn_*.ts, src/test/gro.cli.test.ts, src/test/run.task.*.test.ts), workflow_dispatch
- `.github/workflows/release.yml` runs on push (tags v*), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): peer, in package.json, through @fuzdev/gro
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): peer, in package.json, through @fuzdev/gro
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): optional peer, in package.json, through @fuzdev/gro
- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/gro
- [cord](https://docs.fuz.dev/projects/cord): dev, in package.json, through @fuzdev/gro
- [corpora](https://docs.fuz.dev/projects/corpora): dev, in package.json, through @fuzdev/gro
- [fuz-stack](https://docs.fuz.dev/projects/fuz-stack) (docs.fuz.dev): dev, in package.json, through @fuzdev/gro
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): dev, in package.json, through @fuzdev/gro
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/gro
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/gro
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): dev, in package.json, through @fuzdev/gro
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/gro
- [fuz_template](https://docs.fuz.dev/projects/fuz_template): dev, in package.json, through @fuzdev/gro
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/gro
- [pglet](https://docs.fuz.dev/projects/pglet): dev, in package.json, through @fuzdev/gro
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through @fuzdev/gro
- [tsv](https://docs.fuz.dev/projects/tsv): dev, in package.json, through @fuzdev/gro
- [tsv](https://docs.fuz.dev/projects/tsv) (tsv.fuz.dev): dev, in package.json, through @fuzdev/gro
- [zap](https://docs.fuz.dev/projects/zap): dev, in package.json, through @fuzdev/gro
- [zzz](https://docs.fuz.dev/projects/zzz): dev, in package.json, through @fuzdev/gro

## What it uses

- [tsv](https://docs.fuz.dev/projects/tsv): runtime, in Cargo.toml (registry), through tsv_css, tsv_ignore, tsv_svelte, tsv_ts
- [tsv](https://docs.fuz.dev/projects/tsv): runtime, in package.json, through @fuzdev/tsv
- [blake3](https://docs.fuz.dev/projects/blake3): peer, in package.json, through @fuzdev/blake3-wasm
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): optional peer, in package.json, through svelte-docinfo
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_code
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/fuz_css
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): dev, in package.json, through @fuzdev/fuz_ui
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/mdz

## What it declares from outside the stack

- runtime, in Cargo.toml: argh, blake3, deno_core, deno_web, deno_webidl, getrandom, landlock, libc, seccompiler, serde, serde_json, sha1, sha2, thiserror, tokio, url, v8
- runtime, in package.json: chokidar
- peer, in package.json: svelte, typescript
- optional peer, in package.json: @sveltejs/kit, vite, vitest

## Holds that name it

- [Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool) (in places), for the failure "Two copies drift apart"
- [Shape: No quiet path to take](https://docs.fuz.dev/coherence/design#absorbed-shape) (in places), for the failure "A fault is absorbed and the program runs on"
- [Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool) (in places), for the failure "Green but wrong"
- [Tool: CI reruns the gate](https://docs.fuz.dev/coherence/checks#slow-tool) (in places), for the failure "A slow check gets skipped"
- [Written: Mark built from designed](https://docs.fuz.dev/coherence/claims#stale-written) (in places), for the failure "A stale statement is trusted"
- [Tool: Link and drift checks](https://docs.fuz.dev/coherence/claims#stale-tool) (in places), for the failure "A stale statement is trusted"
- [Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session) (in places), for the failure "A predicted speedup that is not one"
- [Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool) (in places), for the failure "A predicted speedup that is not one"
- [Tool: The gate](https://docs.fuz.dev/coherence/sessions#recurs-tool) (in places), for the failure "A known mistake comes back"
- [Tool: Checks at the edges](https://docs.fuz.dev/coherence/sessions#leak-tool) (in places), for the failure "Private content reaches a public repo"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"

## Comparisons that name it

- [gro's builtin modules against Their Node implementations](https://docs.fuz.dev/coherence/oracles#oracle-gros-builtin-modules-against-their-node-implementations) (twin): Each case runs on gro and must equal what the Node implementation printed for it, but for the differences the case names. Runs: every change. [builtin modules](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#builtin-modules)
- [gro's commands against The Node gro](https://docs.fuz.dev/coherence/oracles#oracle-gros-commands-against-the-node-gro) (twin): Each case runs a command on gro and must equal what the Node gro printed, exit code and both streams, but for the differences the case declares. Runs: every change. [verb differential test](https://github.com/fuzdev/gro/blob/main/crates/gro_cli/tests/verb_differential.rs)
- [gro's module resolver against Node's resolution](https://docs.fuz.dev/coherence/oracles#oracle-gros-module-resolver-against-nodes-resolution) (reference): Node resolves each case to a committed expectation, and the Rust resolver must match it unless the case declares a departure. Runs: every change. [departures from Node](https://github.com/fuzdev/gro/blob/main/src/docs/resolver.md#departures-from-node)
- [gro's release binary against The same commit built at another path](https://docs.fuz.dev/coherence/oracles#oracle-gros-release-binary-against-the-same-commit-built-at-another-path) (build): Two release builds of one commit must be the same, byte for byte. Runs: CI. [reproducible builds](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#reproducible-builds)

## Gates

- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. gro is among the repos with a Cargo workspace at the root.
- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. Where: The repos whose check script runs gro's check. pglet's reaches it through a script of its own, for its TypeScript.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. Where: The repos whose check script runs gro's check. pglet's reaches it through a script of its own, for its TypeScript.
- [A budget for the startup snapshot](https://docs.fuz.dev/coherence/gates#gate-a-budget-for-the-startup-snapshot) (every change): A startup snapshot that has grown past its committed budget. Where: gro.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. Where: The repos whose CI runs gro's check with its build flag.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. Where: The repos whose CI runs gro's check with its lint flag. The flag lints where the repo declares the linter and fails on a lint config without it. gro's publish task passes it too, and the local gate leaves lints to CI.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. Where: The repos whose CI runs gro's check with its workspace flag. The flag checks the tree, and the TODO check runs on any CI run of the check.
- [Kept faults, each planted in turn](https://docs.fuz.dev/coherence/gates#gate-kept-faults-each-planted-in-turn) (CI): A test that still passes with a kept fault planted. Each fault names the test that must fail with it. Where: gro.
- [Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base) (on demand): A performance regression: tsv fails a row past a committed percentage, and gro asks for a written reason. Where: gro and tsv.

Where CI runs less than the local gate, or does not run:

- [zap's CI](https://github.com/fuzdev/zap/blob/main/.github/workflows/check.yml) has no build of gro's runtime, so the tests that evaluate config through it are skipped there, by an explicit allowance

## Actions kept with a person

- [Push a tag, which starts a release in CI for tsv and gro](https://docs.fuz.dev/coherence/actions#action-push-a-tag-which-starts-a-release-in-ci-for-tsv-and-gro) (tool refuses, permission rule, dry run by default): The push tool never sends a tag, and the agent settings its docs recommend deny a raw push. The release script of tsv pushes its own tag, and changes nothing without an explicit flag.
- [Publish a package](https://docs.fuz.dev/coherence/actions#action-publish-a-package) (dry run by default, written rule): The release scripts of tsv, pglet and blake3 change nothing without an explicit flag, which a session could pass. The publish task of gro, the release task of fuz_forge and the xtask publish of fuz have no such default.
- [Deploy a site or a server](https://docs.fuz.dev/coherence/actions#action-deploy-a-site-or-a-server) (dry run by default, written rule): The deploy task of gro, which deploys a site, has no dry default. A server deploy through zap changes nothing without an explicit flag and runs only a plan it has already previewed, which a session can do itself, so there the written rule is what holds.

## Rules that moved down

- [Copy the workspace's whole lint table into a crate that must differ on one lint](https://docs.fuz.dev/coherence/moved#moved-copy-the-workspaces-whole-lint-table-into-a-crate-that-must-differ-on-one-lint) became: The release audit fails a copied table that has dropped a lint or changed a level, and gro and tsv each carry a test for the same.

## Values

The order gro states its priorities in, highest first ([gro's runtime design](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design)):

1. security
2. web-standards conformance
3. developer control and ergonomics
4. speed, startup first
5. binary size, memory

Over every choice: simple and small.

- A decision: speed over security. One realm, intrinsics left mutable and the JIT on for runs, by default, for speed and compatibility. Cost: Some hardening, with frozen intrinsics per package or trust tier listed as a future opt-in tier. [runtime design](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design)
- Passes the question of security: gro's [authority model](https://github.com/fuzdev/gro/blob/main/src/docs/authority.md#imports-or-globals), where authority enters by import and no global carries it, with the network's import, `net`, not on gro yet
- Passes the question of controllability: At the boundary: gro's [host modules](https://github.com/fuzdev/gro/blob/main/src/docs/host_modules.md#where-to-import-them), where a root imports authority, narrows it and hands it down
- Passes the question of simplicity: gro's [design](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design), where staying simple and small is what keeps the surface small enough to audit
- Where the stack falls short of security: gro's security model says its security is not finished, and lists the [open questions](https://github.com/fuzdev/gro/blob/main/src/docs/authority.md#open-questions) it knows of
- Where the stack falls short of controllability: That library code takes its effects as parameters is a written rule, which gro tests over a [named list of its own modules](https://github.com/fuzdev/gro/blob/main/src/test/package_module_closure.test.ts)
- Where the stack falls short of controllability: gro's policy file [accepts so far](https://github.com/fuzdev/gro/blob/main/src/docs/authority.md#the-policy-file) a project's listed tasks and, for a package, the args, exit, stdout, stderr and fs grants, not yet env or spawn
- Where the stack falls short of simplicity: gro's runtime is [bootstrapped on deno_core](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design) and Deno's web-standards extension crates, which it uses thinly behind its own seams so each can be rewritten on its own
- A context: A short command, called in a loop. Startup comes first within speed, since short-lived invocations dominate a loop an agent drives. [gro's runtime design](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design)
- Cited for what efficiency means: gro's [design](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design), where the wins are startup, loading, caching and work avoided

From the [values](https://docs.fuz.dev/values) page.

## What a reader can verify

- Where it is built, [reproducible builds](https://docs.fuz.dev/verify#rebuilding): gro's binary builds [the same, byte for byte](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#reproducible-builds), from a clean checkout of one commit with the same toolchain and cargo home, wherever the checkout is
- Where it is built, [reproducible builds](https://docs.fuz.dev/verify#rebuilding): gro's CI builds one commit at two paths and compares the binaries, a row of the [oracle table](https://docs.fuz.dev/coherence/oracles)
- What it leaves out, [reproducible builds](https://docs.fuz.dev/verify#rebuilding): gro's check [cannot see](https://github.com/fuzdev/gro/blob/main/crates/xtask/src/reproducible.rs) a build on another machine, with another toolchain or with another cargo home, so a pass in CI says nothing of a release's own bytes
- What it leaves out, [reproducible builds](https://docs.fuz.dev/verify#rebuilding): gro links V8 as a [prebuilt archive](https://github.com/fuzdev/gro/blob/main/crates/xtask/src/v8_archive.rs) pinned by the hash it had when first fetched, since upstream publishes no checksum, and both builds of the check link that archive, so a pass shows that gro's own code reproduces, not V8's
- What it leaves out, [reproducible builds](https://docs.fuz.dev/verify#rebuilding): zap's lock says a build of gro is [not reproducible across machines](https://github.com/fuzdev/zap/blob/main/docs/lock.md#the-toolchain-pin), so its pin names one build

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`.github/workflows/check.yml`](https://github.com/fuzdev/gro/blob/main/.github/workflows/check.yml), by [A slow check gets skipped, Tool: CI reruns the gate](https://docs.fuz.dev/coherence/checks#slow-tool)
- cited: [`CLAUDE.md#rust-workspace`](https://github.com/fuzdev/gro/blob/main/CLAUDE.md#rust-workspace), by [A predicted speedup that is not one, Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session)
- cited: [`crates/CLAUDE.md#tests`](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#tests), by [Green but wrong, Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool); [Gates: Kept faults, each planted in turn](https://docs.fuz.dev/coherence/gates#gate-kept-faults-each-planted-in-turn)
- cited: [`crates/CLAUDE.md#builtin-modules`](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#builtin-modules), by [Oracles in use: gro's builtin modules against Their Node implementations](https://docs.fuz.dev/coherence/oracles#oracle-gros-builtin-modules-against-their-node-implementations)
- cited: [`crates/CLAUDE.md#reproducible-builds`](https://github.com/fuzdev/gro/blob/main/crates/CLAUDE.md#reproducible-builds), by [Oracles in use: gro's release binary against The same commit built at another path](https://docs.fuz.dev/coherence/oracles#oracle-gros-release-binary-against-the-same-commit-built-at-another-path); [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
- cited: [`crates/gro_bench/suites/baseline/suite.json`](https://github.com/fuzdev/gro/blob/main/crates/gro_bench/suites/baseline/suite.json), by [A predicted speedup that is not one, Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool); [Gates: A budget for the startup snapshot](https://docs.fuz.dev/coherence/gates#gate-a-budget-for-the-startup-snapshot)
- cited: [`crates/gro_cli/tests/verb_differential.rs`](https://github.com/fuzdev/gro/blob/main/crates/gro_cli/tests/verb_differential.rs), by [Oracles in use: gro's commands against The Node gro](https://docs.fuz.dev/coherence/oracles#oracle-gros-commands-against-the-node-gro)
- cited: [`crates/xtask/src/reproducible.rs`](https://github.com/fuzdev/gro/blob/main/crates/xtask/src/reproducible.rs), by [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
- cited: [`crates/xtask/src/v8_archive.rs`](https://github.com/fuzdev/gro/blob/main/crates/xtask/src/v8_archive.rs), by [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
- cited: [`src/docs/authority.md#imports-or-globals`](https://github.com/fuzdev/gro/blob/main/src/docs/authority.md#imports-or-globals), by [Security, a decision that passes it](https://docs.fuz.dev/values#security)
- cited: [`src/docs/authority.md#open-questions`](https://github.com/fuzdev/gro/blob/main/src/docs/authority.md#open-questions), by [Security, where the stack falls short](https://docs.fuz.dev/values#security)
- cited: [`src/docs/authority.md#the-policy-file`](https://github.com/fuzdev/gro/blob/main/src/docs/authority.md#the-policy-file), by [Controllability, where the stack falls short](https://docs.fuz.dev/values#controllability)
- cited: [`src/docs/box.md`](https://github.com/fuzdev/gro/blob/main/src/docs/box.md), by [A stale statement is trusted, Written: Mark built from designed](https://docs.fuz.dev/coherence/claims#stale-written)
- cited: [`src/docs/gen.md#checking-generated-files`](https://github.com/fuzdev/gro/blob/main/src/docs/gen.md#checking-generated-files), by [Two copies drift apart, Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool); [A stale statement is trusted, Tool: Link and drift checks](https://docs.fuz.dev/coherence/claims#stale-tool)
- cited: [`src/docs/host_modules.md#where-to-import-them`](https://github.com/fuzdev/gro/blob/main/src/docs/host_modules.md#where-to-import-them), by [Controllability, a decision that passes it](https://docs.fuz.dev/values#controllability)
- cited: [`src/docs/resolver.md#departures-from-node`](https://github.com/fuzdev/gro/blob/main/src/docs/resolver.md#departures-from-node), by [Oracles in use: gro's module resolver against Node's resolution](https://docs.fuz.dev/coherence/oracles#oracle-gros-module-resolver-against-nodes-resolution)
- cited: [`src/docs/runtime.md#design`](https://github.com/fuzdev/gro/blob/main/src/docs/runtime.md#design), by [The values, on efficiency](https://docs.fuz.dev/values#contexts); [Simplicity, a decision that passes it](https://docs.fuz.dev/values#simplicity); [Simplicity, where the stack falls short](https://docs.fuz.dev/values#simplicity); [The order gro states](https://docs.fuz.dev/values#orders); [Performance by context: A short command, called in a loop](https://docs.fuz.dev/values#contexts); [A decision of gro: speed over security](https://docs.fuz.dev/values#decisions)
- cited: [`src/docs/task.md#differences-from-the-node-gro`](https://github.com/fuzdev/gro/blob/main/src/docs/task.md#differences-from-the-node-gro), by [Oracles in use: gro's commands against The Node gro](https://docs.fuz.dev/coherence/oracles#oracle-gros-commands-against-the-node-gro)
- cited: [`src/lib/check.task.ts`](https://github.com/fuzdev/gro/blob/main/src/lib/check.task.ts), by [A known mistake comes back, Tool: The gate](https://docs.fuz.dev/coherence/sessions#recurs-tool); [Private content reaches a public repo, Tool: Checks at the edges](https://docs.fuz.dev/coherence/sessions#leak-tool); [Gates: Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install); [Gates: Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map); [Gates: Build](https://docs.fuz.dev/coherence/gates#gate-build); [Gates: Lints](https://docs.fuz.dev/coherence/gates#gate-lints); [Gates: A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root)
- cited: [`src/lib/publish.task.ts`](https://github.com/fuzdev/gro/blob/main/src/lib/publish.task.ts), by [An unattended session does something irreversible, Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool)
- cited: [`src/test/package_module_closure.test.ts`](https://github.com/fuzdev/gro/blob/main/src/test/package_module_closure.test.ts), by [Controllability, where the stack falls short](https://docs.fuz.dev/values#controllability)
- probed: gro/crates/gro_cli/tests/host/differential.rs has expected.json, by [Oracles in use: gro's builtin modules against Their Node implementations](https://docs.fuz.dev/coherence/oracles#oracle-gros-builtin-modules-against-their-node-implementations)
- probed: gro/crates/gro_cli/tests/fixtures/host/oracle.js exists, by [Oracles in use: gro's builtin modules against Their Node implementations](https://docs.fuz.dev/coherence/oracles#oracle-gros-builtin-modules-against-their-node-implementations)
- probed: gro's check.yml has cargo xtask check-rust, by [Oracles in use: gro's builtin modules against Their Node implementations](https://docs.fuz.dev/coherence/oracles#oracle-gros-builtin-modules-against-their-node-implementations); [Oracles in use: gro's commands against The Node gro](https://docs.fuz.dev/coherence/oracles#oracle-gros-commands-against-the-node-gro); [Oracles in use: gro's module resolver against Node's resolution](https://docs.fuz.dev/coherence/oracles#oracle-gros-module-resolver-against-nodes-resolution)
- probed: gro/crates/gro_cli/tests/verb_differential.rs has expected.json, by [Oracles in use: gro's commands against The Node gro](https://docs.fuz.dev/coherence/oracles#oracle-gros-commands-against-the-node-gro)
- probed: gro/crates/gro_cli/tests/fixtures/verb_differential/oracle.js exists, by [Oracles in use: gro's commands against The Node gro](https://docs.fuz.dev/coherence/oracles#oracle-gros-commands-against-the-node-gro)
- probed: gro/crates/xtask/src/snapshot.rs has "verb_differential", by [Oracles in use: gro's commands against The Node gro](https://docs.fuz.dev/coherence/oracles#oracle-gros-commands-against-the-node-gro)
- probed: gro/crates/gro_runtime/src/resolver/tests/node_differential.rs exists, by [Oracles in use: gro's module resolver against Node's resolution](https://docs.fuz.dev/coherence/oracles#oracle-gros-module-resolver-against-nodes-resolution)
- probed: gro/crates/gro_runtime/tests/fixtures/resolution/expected.json exists, by [Oracles in use: gro's module resolver against Node's resolution](https://docs.fuz.dev/coherence/oracles#oracle-gros-module-resolver-against-nodes-resolution)
- probed: gro/src/test/resolution_differential.test.ts exists, by [Oracles in use: gro's module resolver against Node's resolution](https://docs.fuz.dev/coherence/oracles#oracle-gros-module-resolver-against-nodes-resolution)
- probed: gro's check.yml has cargo xtask check-reproducible, by [Oracles in use: gro's release binary against The same commit built at another path](https://docs.fuz.dev/coherence/oracles#oracle-gros-release-binary-against-the-same-commit-built-at-another-path); [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
- probed: gro/CLAUDE.md has `check` leaves it to CI, by [Oracles in use: gro's release binary against The same commit built at another path](https://docs.fuz.dev/coherence/oracles#oracle-gros-release-binary-against-the-same-commit-built-at-another-path)
- probed: gro/src/lib/check.task.ts has invoke_task('gen', { check: true }), by [Gates: Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map)
- probed: gro/src/lib/check.task.ts has package_json_sync(fs_paths, map_package_json, false), by [Gates: Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map)
- probed: gro's workflows has cargo xtask check-rust, by [Gates: A budget for the startup snapshot](https://docs.fuz.dev/coherence/gates#gate-a-budget-for-the-startup-snapshot)
- probed: gro/crates/xtask/src/snapshot.rs has suites/baseline/suite.json, by [Gates: A budget for the startup snapshot](https://docs.fuz.dev/coherence/gates#gate-a-budget-for-the-startup-snapshot)
- probed: gro/crates/gro_bench/suites/baseline/suite.json has "snapshot_bytes", by [Gates: A budget for the startup snapshot](https://docs.fuz.dev/coherence/gates#gate-a-budget-for-the-startup-snapshot)
- probed: gro/src/lib/internal/publish_task_run.ts has invoke_task('check', { workspace: true, lint: true }), by [Gates: Lints](https://docs.fuz.dev/coherence/gates#gate-lints)
- probed: gro/src/lib/check.task.ts has env.get('CI') === 'true', by [Gates: A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root)
- probed: gro's check.yml has cargo xtask faults, by [Gates: Kept faults, each planted in turn](https://docs.fuz.dev/coherence/gates#gate-kept-faults-each-planted-in-turn)
- probed: gro/crates/gro_cli/tests/escape/faults.json exists, by [Gates: Kept faults, each planted in turn](https://docs.fuz.dev/coherence/gates#gate-kept-faults-each-planted-in-turn)
- probed: gro/crates/CLAUDE.md has so its gate is CI's, by [Gates: Kept faults, each planted in turn](https://docs.fuz.dev/coherence/gates#gate-kept-faults-each-planted-in-turn)
- probed: gro/crates/xtask/src/bench/base.rs has --base, by [Gates: Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base)
- probed: gro's workflows lacks xtask bench, by [Gates: Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base)
- probed: gro/src/docs/authority.md has Security is the north star, and it isn't finished, by [Security, where the stack falls short](https://docs.fuz.dev/values#security)
- probed: gro/src/test/package_module_closure.test.ts has const PACKAGE_MODULES = [, by [Controllability, where the stack falls short](https://docs.fuz.dev/values#controllability)
- probed: gro/crates/gro_runtime/src/policy.rs has Capability::Env | Capability::Spawn => false, by [Controllability, where the stack falls short](https://docs.fuz.dev/values#controllability)
- probed: gro/src/docs/runtime.md has It's bootstrapped on [deno_core], by [Simplicity, where the stack falls short](https://docs.fuz.dev/values#simplicity)
- probed: gro/crates/xtask/src/reproducible.rs has What it can't see: a build on another machine, by [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
- probed: gro/crates/xtask/src/v8_archive.rs has Upstream publishes no checksum, by [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
