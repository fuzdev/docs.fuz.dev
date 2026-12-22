# fuz_code

> frontend · ready · TypeScript · https://code.fuz.dev/

[fuz_code](https://github.com/fuzdev/fuz_code) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-20, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_code

Listed below: 1 consumer, 16 more for development, 2 dependencies, 6 more for development, 5 gate entries, 3 values records.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, gen check, format check (run before committing)
- Used by: fuz_ui; and 16 more for development or a build

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, gen check, format check (run before committing) (line 16, marked as the command to run before committing)

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): optional peer, in package.json, through @fuzdev/fuz_code
- [cord](https://docs.fuz.dev/projects/cord): dev, in package.json, through @fuzdev/fuz_code
- [fuz-stack](https://docs.fuz.dev/projects/fuz-stack) (docs.fuz.dev): dev, in package.json, through @fuzdev/fuz_code
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): dev, in package.json, through @fuzdev/fuz_code
- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): dev, in package.json, through @fuzdev/fuz_code
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/fuz_code
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): dev, in package.json, through @fuzdev/fuz_code
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): dev, in package.json, through @fuzdev/fuz_code
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/fuz_code
- [fuz_template](https://docs.fuz.dev/projects/fuz_template): dev, in package.json, through @fuzdev/fuz_code
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/fuz_code
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/fuz_code
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/fuz_code
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through @fuzdev/fuz_code
- [tsv](https://docs.fuz.dev/projects/tsv) (tsv.fuz.dev): dev, in package.json, through @fuzdev/fuz_code
- [zap](https://docs.fuz.dev/projects/zap): dev, in package.json, through @fuzdev/fuz_code
- [zzz](https://docs.fuz.dev/projects/zzz): dev, in package.json, through @fuzdev/fuz_code

## What it uses

- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): optional peer, in package.json, through @fuzdev/fuz_css
- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): dev, in package.json, through @fuzdev/fuz_ui
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through svelte-docinfo

## What it declares from outside the stack

- runtime, in package.json: magic-string, zimmerframe
- peer, in package.json: esm-env
- optional peer, in package.json: svelte

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. fuz_code is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. fuz_code is among the repos whose check script runs gro's check.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. fuz_code is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. fuz_code is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. fuz_code is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.

## Values

The order fuz_code states its priorities in, highest first ([fuz_code's guidelines](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#development-guidelines)):

1. correct
2. fast

- A decision: correctness over speed. A correctness gain that costs a few percent is taken. Cost: A few percent of speed, with the gain weighed against speed only where it would make some input pathological. [guidelines](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#development-guidelines)
- Where the stack falls short of performance: fuz_code's [browser benchmark results](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#cost-model) are pasted in by hand, and the benchmark it calls its regression gate runs outside a browser

From the [values](https://docs.fuz.dev/values) page.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`CLAUDE.md#cost-model`](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#cost-model), by [Performance, where the stack falls short](https://docs.fuz.dev/values#performance)
- cited: [`CLAUDE.md#development-guidelines`](https://github.com/fuzdev/fuz_code/blob/main/CLAUDE.md#development-guidelines), by [The order fuz_code states](https://docs.fuz.dev/values#orders); [A decision of fuz_code: correctness over speed](https://docs.fuz.dev/values#decisions)
- probed: fuz_code/CLAUDE.md has hand-pasted from the browser benchmark UI, by [Performance, where the stack falls short](https://docs.fuz.dev/values#performance)
