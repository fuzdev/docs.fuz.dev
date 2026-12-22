# fuz_css

> frontend · ready · CSS · https://css.fuz.dev/

[fuz_css](https://github.com/fuzdev/fuz_css) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-20, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_css

Listed below: 5 consumers, 12 more for development, 2 dependencies, 6 more for development, 1 hold, 5 gate entries.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, format check (run before committing)
- Used by: fuz_blog, fuz_repos, fuz_ui, fuz_app, fuz_code; and 12 more for development or a build

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, format check (run before committing) (line 18, marked as the command to run before committing)

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): peer, in package.json, through @fuzdev/fuz_css
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): peer, in package.json, through @fuzdev/fuz_css
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): peer, in package.json, through @fuzdev/fuz_css
- [fuz_app](https://docs.fuz.dev/projects/fuz_app): optional peer, in package.json, through @fuzdev/fuz_css
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): optional peer, in package.json, through @fuzdev/fuz_css
- [cord](https://docs.fuz.dev/projects/cord): dev, in package.json, through @fuzdev/fuz_css
- [fuz-stack](https://docs.fuz.dev/projects/fuz-stack) (docs.fuz.dev): dev, in package.json, through @fuzdev/fuz_css
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): dev, in package.json, through @fuzdev/fuz_css
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/fuz_css
- [fuz_template](https://docs.fuz.dev/projects/fuz_template): dev, in package.json, through @fuzdev/fuz_css
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): dev, in package.json, through @fuzdev/fuz_css
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/fuz_css
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/fuz_css
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through @fuzdev/fuz_css
- [tsv](https://docs.fuz.dev/projects/tsv) (tsv.fuz.dev): dev, in package.json, through @fuzdev/fuz_css
- [zap](https://docs.fuz.dev/projects/zap): dev, in package.json, through @fuzdev/fuz_css
- [zzz](https://docs.fuz.dev/projects/zzz): dev, in package.json, through @fuzdev/fuz_css

## What it uses

- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_code
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): dev, in package.json, through @fuzdev/fuz_ui
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through svelte-docinfo

## What it declares from outside the stack

- runtime, in package.json: @sveltejs/acorn-typescript, @webref/css, acorn, svelte, zimmerframe
- optional peer, in package.json: vite

## Holds that name it

- [Tool: Lints for the mechanical rules](https://docs.fuz.dev/coherence/design#average-tool) (in places), for the failure "Design drifts to the model's average"

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. fuz_css is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. fuz_css is among the repos whose check script runs gro's check.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. fuz_css is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. fuz_css is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. fuz_css is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`src/lib/diagnostics.ts`](https://github.com/fuzdev/fuz_css/blob/main/src/lib/diagnostics.ts), by [Design drifts to the model's average, Tool: Lints for the mechanical rules](https://docs.fuz.dev/coherence/design#average-tool)
