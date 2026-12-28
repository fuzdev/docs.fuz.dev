# gro

> tooling · experimental · TypeScript, Rust

[gro](https://github.com/fuzdev/gro) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-28, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/gro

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

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --build
- with a CI step, on a push or a pull request, that runs gro's check with --lint
- with a Cargo workspace at the root

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch
- `.github/workflows/macos.yml` runs on push (branches main; paths .github/workflows/macos.yml, package-lock.json, src/lib/gro.ts, src/lib/gro_helpers.ts, src/lib/invoke.ts, src/lib/loader.ts, src/lib/spawn.ts, src/lib/internal/node_*.ts, src/lib/internal/run_task_run.ts, src/lib/internal/spawn_*.ts, src/test/gro.cli.test.ts, src/test/run.task.*.test.ts), workflow_dispatch
- `.github/workflows/release.yml` runs on push (tags v*), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`
- `CLAUDE.md`: Gro architecture reference
- `CONTRIBUTING.md`: Contributing to Fuz

In its docs directory:

- `src/docs/authority.md`: authority
- `src/docs/box.md`: box
- `src/docs/build.md`: build
- `src/docs/checks.md`: checks
- `src/docs/comparison.md`: comparison
- `src/docs/config.md`: config
- `src/docs/deploy.md`: deploy
- `src/docs/dev.md`: dev
- `src/docs/eval.md`: eval
- `src/docs/fs.md`: fs
- `src/docs/gen.md`: gen
- `src/docs/glossary.md`: glossary
- `src/docs/gro_plugin_server.md`: server plugin
- `src/docs/gro_plugin_sveltekit_app.md`: SvelteKit app plugin
- `src/docs/gro_plugin_sveltekit_library.md`: SvelteKit library plugin
- `src/docs/host_modules.md`: host modules
- `src/docs/plugin.md`: plugin
- `src/docs/process_modules.md`: process modules
- `src/docs/publish.md`: publish
- `src/docs/quickstart.md`: quickstart
- `src/docs/README.md`
- `src/docs/resolver.md`: resolver
- `src/docs/run.md`: run
- `src/docs/runtime.md`: runtime
- `src/docs/spawn.md`: spawn
- `src/docs/status.md`: status
- `src/docs/task.md`: task
- `src/docs/tasks.md`: tasks
- `src/docs/test.md`: test
- `src/docs/typescript.md`: typescript

For one directory:

- `crates/CLAUDE.md`: crates/

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): peer, in package.json, through @fuzdev/gro
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): peer, in package.json, through @fuzdev/gro
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): optional peer, in package.json, through @fuzdev/gro
- only for development or a build: blake3, cord, corpora, fuz-stack, fuz_app, fuz_code, fuz_css, fuz_forge, fuz_schema, fuz_template, fuz_util, mdz, pglet, svelte-docinfo, tsv, zap, zzz

Through another project:

- zzz, through fuz_repos
- fuz_app, through fuz_ui, by an optional dependency

By one shortest chain of what the manifests declare outside their dev tables, through required dependencies where there is such a chain. A change can travel along it, and whether it does depends on what each project uses of the next.

## What it uses

- [tsv](https://docs.fuz.dev/projects/tsv): runtime, in Cargo.toml (registry), through tsv_css, tsv_ignore, tsv_svelte, tsv_ts
- [tsv](https://docs.fuz.dev/projects/tsv): runtime, in package.json, through @fuzdev/tsv
- [blake3](https://docs.fuz.dev/projects/blake3): peer, in package.json, through @fuzdev/blake3-wasm
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): optional peer, in package.json, through svelte-docinfo
- only for development or a build: fuz_code, fuz_css, fuz_ui, mdz

## What it declares from outside the stack

- runtime, in Cargo.toml: argh, blake3, brotli, deno_core, deno_web, deno_webidl, flate2, getrandom, graviola, landlock, libc, rustls, rustls-graviola, seccompiler, serde, serde_json, sha1, sha2, thiserror, tokio, url, v8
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

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. Where: The repos whose check script runs gro's check. pglet's reaches it through a script of its own, for its TypeScript.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. Where: The repos whose check script runs gro's check. pglet's reaches it through a script of its own, for its TypeScript.
- [A budget for the startup snapshot](https://docs.fuz.dev/coherence/gates#gate-a-budget-for-the-startup-snapshot) (every change): A startup snapshot that has grown past its committed budget. Where: gro.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. Where: The repos whose CI runs gro's check with its build flag.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. Where: The repos whose CI runs gro's check with its lint flag. The flag lints where the repo declares the linter and fails on a lint config without it. gro's publish task passes it too, and the local gate leaves lints to CI.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. Where: The repos whose CI runs gro's check with its workspace flag. The flag checks the tree, and the TODO check runs on any CI run of the check.
- [Kept faults, each planted in turn](https://docs.fuz.dev/coherence/gates#gate-kept-faults-each-planted-in-turn) (CI): A test that still passes with a kept fault planted. Each fault names the test that must fail with it. Where: gro.
- [Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base) (on demand): A performance regression: tsv fails a row past a committed percentage, and gro asks for a written reason. Where: gro and tsv.
- gro, by the classes of repos above: [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change)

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

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `.github/workflows/check.yml`
  - cited: 1
  - probed, has `cargo xtask check-rust`: 2, 3, 4
  - probed, has `cargo xtask check-reproducible`: 5, 6
  - probed, has `cargo xtask faults`: 7
- `CLAUDE.md`
  - cited at `#rust-workspace`: 8
  - probed, has `` `check` leaves it to CI ``: 5
- `crates/CLAUDE.md`
  - cited at `#tests`: 9, 7
  - cited at `#builtin-modules`: 2
  - cited at `#reproducible-builds`: 5, 6
  - probed, has `so its gate is CI's`: 7
- `crates/gro_bench/suites/baseline/suite.json`
  - cited: 10, 11
  - probed, has `"snapshot_bytes"`: 11
- `crates/gro_cli/tests/escape/faults.json`
  - probed, exists: 7
- `crates/gro_cli/tests/fixtures/host/oracle.js`
  - probed, exists: 2
- `crates/gro_cli/tests/fixtures/verb_differential/oracle.js`
  - probed, exists: 3
- `crates/gro_cli/tests/host/differential.rs`
  - probed, has `expected.json`: 2
- `crates/gro_cli/tests/verb_differential.rs`
  - cited: 3
  - probed, has `expected.json`: 3
- `crates/gro_runtime/src/policy.rs`
  - probed, has `Capability::Env | Capability::Spawn => false`: 12
- `crates/gro_runtime/src/resolver/tests/node_differential.rs`
  - probed, exists: 4
- `crates/gro_runtime/tests/fixtures/resolution/expected.json`
  - probed, exists: 4
- `crates/xtask/src/bench/base.rs`
  - probed, has `--base`: 13
- `crates/xtask/src/reproducible.rs`
  - cited: 6
  - probed, has `What it can't see: a build on another machine`: 6
- `crates/xtask/src/snapshot.rs`
  - probed, has `"verb_differential"`: 3
  - probed, has `suites/baseline/suite.json`: 11
- `crates/xtask/src/v8_archive.rs`
  - cited: 6
  - probed, has `Upstream publishes no checksum`: 6
- `src/docs/authority.md`
  - cited at `#imports-or-globals`: 14
  - cited at `#open-questions`: 15
  - cited at `#the-policy-file`: 12
  - probed, has `Security is the north star, and it isn't finished`: 15
- `src/docs/box.md`
  - cited: 16
- `src/docs/gen.md`
  - cited at `#checking-generated-files`: 17, 18
- `src/docs/host_modules.md`
  - cited at `#where-to-import-them`: 19
- `src/docs/resolver.md`
  - cited at `#departures-from-node`: 4
- `src/docs/runtime.md`
  - cited at `#design`: 20, 21, 22, 23, 24, 25
  - probed, has `It's bootstrapped on [deno_core]`: 22
- `src/docs/task.md`
  - cited at `#differences-from-the-node-gro`: 3
- `src/lib/check.task.ts`
  - cited: 26, 27, 28, 29, 30, 31, 32
  - probed, has `invoke_task('gen', { check: true })`: 29
  - probed, has `package_json_sync(fs_paths, map_package_json, false)`: 29
  - probed, has `env.get('CI') === 'true'`: 32
- `src/lib/internal/publish_task_run.ts`
  - probed, has `invoke_task('check', { workspace: true, lint: true })`: 31
- `src/lib/publish.task.ts`
  - cited: 33
- `src/test/package_module_closure.test.ts`
  - cited: 12
  - probed, has `const PACKAGE_MODULES = [`: 12
- `src/test/resolution_differential.test.ts`
  - probed, exists: 4
- any CI workflow
  - probed, has `cargo xtask check-rust`: 11
  - probed, lacks `xtask bench`: 13

Records:

1. [A slow check gets skipped, Tool: CI reruns the gate](https://docs.fuz.dev/coherence/checks#slow-tool)
2. [Oracles in use: gro's builtin modules against Their Node implementations](https://docs.fuz.dev/coherence/oracles#oracle-gros-builtin-modules-against-their-node-implementations)
3. [Oracles in use: gro's commands against The Node gro](https://docs.fuz.dev/coherence/oracles#oracle-gros-commands-against-the-node-gro)
4. [Oracles in use: gro's module resolver against Node's resolution](https://docs.fuz.dev/coherence/oracles#oracle-gros-module-resolver-against-nodes-resolution)
5. [Oracles in use: gro's release binary against The same commit built at another path](https://docs.fuz.dev/coherence/oracles#oracle-gros-release-binary-against-the-same-commit-built-at-another-path)
6. [What a reader can verify: Reproducible builds](https://docs.fuz.dev/verify#rebuilding)
7. [Gates: Kept faults, each planted in turn](https://docs.fuz.dev/coherence/gates#gate-kept-faults-each-planted-in-turn)
8. [A predicted speedup that is not one, Session: Race the candidates](https://docs.fuz.dev/coherence/claims#speedup-session)
9. [Green but wrong, Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool)
10. [A predicted speedup that is not one, Tool: Committed size limits](https://docs.fuz.dev/coherence/claims#speedup-tool)
11. [Gates: A budget for the startup snapshot](https://docs.fuz.dev/coherence/gates#gate-a-budget-for-the-startup-snapshot)
12. [Controllability, where the stack falls short](https://docs.fuz.dev/values#controllability)
13. [Gates: Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base)
14. [Security, a decision that passes it](https://docs.fuz.dev/values#security)
15. [Security, where the stack falls short](https://docs.fuz.dev/values#security)
16. [A stale statement is trusted, Written: Mark built from designed](https://docs.fuz.dev/coherence/claims#stale-written)
17. [Two copies drift apart, Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool)
18. [A stale statement is trusted, Tool: Link and drift checks](https://docs.fuz.dev/coherence/claims#stale-tool)
19. [Controllability, a decision that passes it](https://docs.fuz.dev/values#controllability)
20. [The values, on efficiency](https://docs.fuz.dev/values#contexts)
21. [Simplicity, a decision that passes it](https://docs.fuz.dev/values#simplicity)
22. [Simplicity, where the stack falls short](https://docs.fuz.dev/values#simplicity)
23. [The order gro states](https://docs.fuz.dev/values#orders)
24. [Performance by context: A short command, called in a loop](https://docs.fuz.dev/values#contexts)
25. [A decision of gro: speed over security](https://docs.fuz.dev/values#decisions)
26. [A known mistake comes back, Tool: The gate](https://docs.fuz.dev/coherence/sessions#recurs-tool)
27. [Private content reaches a public repo, Tool: Checks at the edges](https://docs.fuz.dev/coherence/sessions#leak-tool)
28. [Gates: Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install)
29. [Gates: Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map)
30. [Gates: Build](https://docs.fuz.dev/coherence/gates#gate-build)
31. [Gates: Lints](https://docs.fuz.dev/coherence/gates#gate-lints)
32. [Gates: A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root)
33. [An unattended session does something irreversible, Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool)
