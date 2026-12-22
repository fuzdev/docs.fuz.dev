# fuz-stack

> tooling · ready · https://docs.fuz.dev/skills/fuz-stack

[fuz-stack](https://github.com/fuzdev/docs.fuz.dev) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-22, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz-stack

Listed below: 9 dependencies for development, 1 opening paragraph, 36 holds, 10 gate entries, 4 kept actions, 5 moved rules, 5 values records.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, gen --check, format --check (run before committing)
- Used by: no stack repo declares a dependency on it
- Kept with a person: [Delete files or data](https://docs.fuz.dev/coherence/actions#action-delete-files-or-data); [Change a version or a changelog](https://docs.fuz.dev/coherence/actions#action-change-a-version-or-a-changelog); [Add or upgrade a dependency](https://docs.fuz.dev/coherence/actions#action-add-or-upgrade-a-dependency); [Create a package or a crate](https://docs.fuz.dev/coherence/actions#action-create-a-package-or-a-crate)

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, gen --check, format --check (run before committing) (line 81, marked as the command to run before committing)

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What it uses

- [blake3](https://docs.fuz.dev/projects/blake3) (declared by docs.fuz.dev): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_code](https://docs.fuz.dev/projects/fuz_code) (declared by docs.fuz.dev): dev, in package.json, through @fuzdev/fuz_code
- [fuz_css](https://docs.fuz.dev/projects/fuz_css) (declared by docs.fuz.dev): dev, in package.json, through @fuzdev/fuz_css
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema) (declared by docs.fuz.dev): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui) (declared by docs.fuz.dev): dev, in package.json, through @fuzdev/fuz_ui
- [fuz_util](https://docs.fuz.dev/projects/fuz_util) (declared by docs.fuz.dev): dev, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro) (declared by docs.fuz.dev): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz) (declared by docs.fuz.dev): dev, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo) (declared by docs.fuz.dev): dev, in package.json, through svelte-docinfo

## In the opening of the coherence section

The written rule is that work stays uncommitted until it is reviewed, and that commits that have landed are [reviewed again](https://docs.fuz.dev/skills/grimoire#work-loop), by agents when asked and by the maintainer. Two of the stack's projects show what there is to read: zzz's [projects view](https://github.com/fuzdev/zzz/blob/main/docs/projects.md#projects) shows each registered repo's uncommitted counts and its distance from origin, and fuz_forge [shows the commit log and single-commit diffs](https://github.com/fuzdev/fuz_forge/blob/main/docs/forge.md#initial-focus) of one hosted repo at a time, to a reader and not as a code-review workflow.

## Holds that name it

- [Written: Conventions in loaded files](https://docs.fuz.dev/coherence/design#average-written) (throughout), for the failure "Design drifts to the model's average"
- [Tool: Lints for the mechanical rules](https://docs.fuz.dev/coherence/design#average-tool) (in places), for the failure "Design drifts to the model's average"
- [Written: One name, one copy, no shims](https://docs.fuz.dev/coherence/design#copies-written) (throughout), for the failure "Two copies drift apart"
- [Tool: Drift checks and twin suites](https://docs.fuz.dev/coherence/design#copies-tool) (in places), for the failure "Two copies drift apart"
- [Shape: One schema, one library](https://docs.fuz.dev/coherence/design#copies-shape) (in places), for the failure "Two copies drift apart"
- [Written: Fail loud, not just closed](https://docs.fuz.dev/coherence/design#absorbed-written) (throughout), for the failure "A fault is absorbed and the program runs on"
- [Tool: Schema drift guard](https://docs.fuz.dev/coherence/design#absorbed-tool) (in places), for the failure "A fault is absorbed and the program runs on"
- [Shape: No quiet path to take](https://docs.fuz.dev/coherence/design#absorbed-shape) (in places), for the failure "A fault is absorbed and the program runs on"
- [Person: Review after landing](https://docs.fuz.dev/coherence/checks#green-person) (in places), for the failure "Green but wrong"
- [Session: Writer and reviewer loop](https://docs.fuz.dev/coherence/checks#green-session) (in places), for the failure "Green but wrong"
- [Tool: Oracles, mutants and control cases](https://docs.fuz.dev/coherence/checks#green-tool) (in places), for the failure "Green but wrong"
- [Session: The expected diff is read as code](https://docs.fuz.dev/coherence/checks#silenced-session) (in places), for the failure "A check is silenced instead of satisfied"
- [Written: Fix the code, not the expectation](https://docs.fuz.dev/coherence/checks#silenced-written) (in places), for the failure "A check is silenced instead of satisfied"
- [Tool: Suppressions that expire](https://docs.fuz.dev/coherence/checks#silenced-tool) (in places), for the failure "A check is silenced instead of satisfied"
- [Written: Read the exit code](https://docs.fuz.dev/coherence/checks#gate-written) (throughout), for the failure "A gate stops gating"
- [Tool: Suites that fail on a skip](https://docs.fuz.dev/coherence/checks#gate-tool) (in places), for the failure "A gate stops gating"
- [Written: The full gate before landing](https://docs.fuz.dev/coherence/checks#slow-written) (throughout), for the failure "A slow check gets skipped"
- [Shape: Fast tools](https://docs.fuz.dev/coherence/checks#slow-shape) (in places), for the failure "A slow check gets skipped"
- [Session: Check the claim against the code](https://docs.fuz.dev/coherence/claims#claim-session) (in places), for the failure "A wrong claim gets acted on"
- [Written: Leads, not facts](https://docs.fuz.dev/coherence/claims#claim-written) (throughout), for the failure "A wrong claim gets acted on"
- [Session: Distill, then delete](https://docs.fuz.dev/coherence/claims#stale-session) (in places), for the failure "A stale statement is trusted"
- [Written: Mark built from designed](https://docs.fuz.dev/coherence/claims#stale-written) (in places), for the failure "A stale statement is trusted"
- [Tool: Link and drift checks](https://docs.fuz.dev/coherence/claims#stale-tool) (in places), for the failure "A stale statement is trusted"
- [Shape: Docs generated from source](https://docs.fuz.dev/coherence/claims#stale-shape) (in places), for the failure "A stale statement is trusted"
- [Written: Measure before claiming](https://docs.fuz.dev/coherence/claims#speedup-written) (throughout), for the failure "A predicted speedup that is not one"
- [Written: The correction is written down](https://docs.fuz.dev/coherence/sessions#recurs-written) (throughout), for the failure "A known mistake comes back"
- [Tool: The gate](https://docs.fuz.dev/coherence/sessions#recurs-tool) (in places), for the failure "A known mistake comes back"
- [Shape: Impossible states do not compile](https://docs.fuz.dev/coherence/sessions#recurs-shape) (in places), for the failure "A known mistake comes back"
- [Written: One writer per checkout](https://docs.fuz.dev/coherence/sessions#collide-written) (in places), for the failure "Two sessions collide"
- [Shape: A worktree per effort](https://docs.fuz.dev/coherence/sessions#collide-shape) (in places), for the failure "Two sessions collide"
- [Written: The planning layer stays out](https://docs.fuz.dev/coherence/sessions#leak-written) (throughout), for the failure "Private content reaches a public repo"
- [Tool: Checks at the edges](https://docs.fuz.dev/coherence/sessions#leak-tool) (in places), for the failure "Private content reaches a public repo"
- [Shape: An inert planning layer](https://docs.fuz.dev/coherence/sessions#leak-shape) (in places), for the failure "Private content reaches a public repo"
- [Person: The maintainer releases](https://docs.fuz.dev/coherence/sessions#irreversible-person) (throughout), for the failure "An unattended session does something irreversible"
- [Written: Rules for versions and dependencies](https://docs.fuz.dev/coherence/sessions#irreversible-written) (throughout), for the failure "An unattended session does something irreversible"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. docs.fuz.dev is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. docs.fuz.dev is among the repos whose check script runs gro's check.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. docs.fuz.dev is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. docs.fuz.dev is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. docs.fuz.dev is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.
- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. Where: The repos with a Cargo workspace, less the CI gaps listed under the gates table, and less zervo, whose lints only warn and which checks no doc links.
- [Release audit](https://docs.fuz.dev/coherence/gates#gate-release-audit) (every change): A forbidden crate or a test-only feature in a release build, a broken layering rule, and a copied lint table that has drifted. Where: fuz, fuz_forge, zap, zzz and cord. pglet runs an audit of its own, for its test-only crate alone.
- [Required programs and suites](https://docs.fuz.dev/coherence/gates#gate-required-programs-and-suites) (every change): A suite that passes by skipping: a program a test needs is missing, or a database suite is left off the CI list. Where: zap and fuz for programs, and fuz, fuz_forge and cord for the CI list.
- [Evidence links and file probes on this site](https://docs.fuz.dev/coherence/gates#gate-evidence-links-and-file-probes-on-this-site) (on demand): A link in this site's data whose file or heading is gone, and a file probe that no longer holds. Where: This site.
- [Wall time and instruction counts against a base](https://docs.fuz.dev/coherence/gates#gate-wall-time-and-instruction-counts-against-a-base) (on demand): A performance regression: tsv fails a row past a committed percentage, and gro asks for a written reason. Where: gro and tsv.

## Actions kept with a person

- [Delete files or data](https://docs.fuz.dev/coherence/actions#action-delete-files-or-data) (dry run by default, written rule): No rule names deletion. In the stack's own Rust tools a new command that is hard to undo is a dry run until it is given an explicit flag.
- [Change a version or a changelog](https://docs.fuz.dev/coherence/actions#action-change-a-version-or-a-changelog) (written rule): Only a written rule: no gate detects the change.
- [Add or upgrade a dependency](https://docs.fuz.dev/coherence/actions#action-add-or-upgrade-a-dependency) (written rule): Only a written rule, with an allowlist to choose from. fuz_schema has a test that fails on any runtime dependency of its own.
- [Create a package or a crate](https://docs.fuz.dev/coherence/actions#action-create-a-package-or-a-crate) (written rule): Only a written rule: the release audit checks the crate graph, not new members, and tsv asks only that a new crate declare whether it publishes.

## Rules that moved down

- [Add a crate to the CI list by hand when it gains a database suite](https://docs.fuz.dev/coherence/moved#moved-add-a-crate-to-the-ci-list-by-hand-when-it-gains-a-database-suite) became: A test that holds the CI lists to the tree, since a missing entry left the job green.
- [Copy the workspace's whole lint table into a crate that must differ on one lint](https://docs.fuz.dev/coherence/moved#moved-copy-the-workspaces-whole-lint-table-into-a-crate-that-must-differ-on-one-lint) became: The release audit fails a copied table that has dropped a lint or changed a level, and gro and tsv each carry a test for the same.
- [Look up the home directory one way](https://docs.fuz.dev/coherence/moved#moved-look-up-the-home-directory-one-way) became: One hardened function, and in fuz and fuz_forge a lint that refuses the standard one. A direct read of the variable is still only a rule.
- [Keep each table's column list in step with its schema](https://docs.fuz.dev/coherence/moved#moved-keep-each-tables-column-list-in-step-with-its-schema) became: A test that holds each list to the live schema, in both directions.
- [Keep test-only code out of a release build](https://docs.fuz.dev/coherence/moved#moved-keep-test-only-code-out-of-a-release-build) became: The test-only code is a crate of its own, and the release audit refuses it in a shipped binary.

## Values

- Passes the question of security: The fuz-stack [spine rules](https://docs.fuz.dev/skills/fuz-stack/references/rust-spine#rules), where a misconfiguration with a security consequence refuses the boot instead of running degraded
- Passes the question of performance: The fuz-stack [performance reference](https://docs.fuz.dev/skills/fuz-stack/references/rust-perf#measure), where a claim comes from a harness and states its noise floor
- Passes the question of controllability: In the source: the fuz-stack [dependency injection](https://docs.fuz.dev/skills/fuz-stack/references/dependency-injection#the-convention) convention, where a side effect is a parameter and a root decides what is passed
- A context: WASM loaded by a page. The build is picked by measurement per runtime, and the small build is right wherever bundle size matters. The [WASM reference](https://docs.fuz.dev/skills/fuz-stack/references/wasm-patterns#wasm-bindgen-builds)
- A context: WASM run by a host. A host can spend bytes for speed where a browser bundle cannot. The [WASM reference](https://docs.fuz.dev/skills/fuz-stack/references/wasm-patterns#component-model)

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

### docs.fuz.dev

- cited: [`CLAUDE.md#evidence-check`](https://github.com/fuzdev/docs.fuz.dev/blob/main/CLAUDE.md#evidence-check), by [A stale statement is trusted, Tool: Link and drift checks](https://docs.fuz.dev/coherence/claims#stale-tool); [Gates: Evidence links and file probes on this site](https://docs.fuz.dev/coherence/gates#gate-evidence-links-and-file-probes-on-this-site)
- cited: [`src/routes/skills/CLAUDE.md#gen-file-pattern`](https://github.com/fuzdev/docs.fuz.dev/blob/main/src/routes/skills/CLAUDE.md#gen-file-pattern), by [A stale statement is trusted, Shape: Docs generated from source](https://docs.fuz.dev/coherence/claims#stale-shape)
- probed: docs.fuz.dev/src/routes/evidence_check.task.ts exists, by [Gates: Evidence links and file probes on this site](https://docs.fuz.dev/coherence/gates#gate-evidence-links-and-file-probes-on-this-site)
- probed: docs.fuz.dev's workflows lacks evidence_check, by [Gates: Evidence links and file probes on this site](https://docs.fuz.dev/coherence/gates#gate-evidence-links-and-file-probes-on-this-site)
