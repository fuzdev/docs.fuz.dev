# fuz_util

> utilities · ready · TypeScript · https://util.fuz.dev/

[fuz_util](https://github.com/fuzdev/fuz_util) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-20, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_util

Listed below: 9 consumers, 11 more for development, 3 dependencies, 5 more for development, 5 gate entries.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, format check (run before committing)
- Used by: fuz_app, fuz_blog, fuz_code, fuz_css, fuz_repos, fuz_ui, gro, mdz, zzz; and 11 more for development or a build

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, format check (run before committing) (line 14, marked as the command to run before committing)

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [fuz_app](https://docs.fuz.dev/projects/fuz_app): peer, in package.json, through @fuzdev/fuz_util
- [fuz_blog](https://docs.fuz.dev/projects/fuz_blog): peer, in package.json, through @fuzdev/fuz_util
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): peer, in package.json, through @fuzdev/fuz_util
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): peer, in package.json, through @fuzdev/fuz_util
- [fuz_repos](https://docs.fuz.dev/projects/fuz_repos): peer, in package.json, through @fuzdev/fuz_util
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): peer, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro): peer, in package.json, through @fuzdev/fuz_util
- [mdz](https://docs.fuz.dev/projects/mdz): peer, in package.json, through @fuzdev/fuz_util
- [zzz](https://docs.fuz.dev/projects/zzz): peer, in package.json, through @fuzdev/fuz_util
- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/fuz_util
- [cord](https://docs.fuz.dev/projects/cord): dev, in package.json, through @fuzdev/fuz_util
- [corpora](https://docs.fuz.dev/projects/corpora): dev, in package.json, through @fuzdev/fuz_util
- [fuz-stack](https://docs.fuz.dev/projects/fuz-stack) (docs.fuz.dev): dev, in package.json, through @fuzdev/fuz_util
- [fuz_forge](https://docs.fuz.dev/projects/fuz_forge): dev, in package.json, through @fuzdev/fuz_util
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): dev, in package.json, through @fuzdev/fuz_util
- [fuz_template](https://docs.fuz.dev/projects/fuz_template): dev, in package.json, through @fuzdev/fuz_util
- [pglet](https://docs.fuz.dev/projects/pglet): dev, in package.json, through @fuzdev/fuz_util
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through @fuzdev/fuz_util
- [tsv](https://docs.fuz.dev/projects/tsv): dev, in package.json, through @fuzdev/fuz_util
- [tsv](https://docs.fuz.dev/projects/tsv) (tsv.fuz.dev): dev, in package.json, through @fuzdev/fuz_util
- [zap](https://docs.fuz.dev/projects/zap): dev, in package.json, through @fuzdev/fuz_util

## What it uses

- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [blake3](https://docs.fuz.dev/projects/blake3): optional peer, in package.json, through @fuzdev/blake3-wasm
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): optional peer, in package.json, through svelte-docinfo
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_code
- [fuz_css](https://docs.fuz.dev/projects/fuz_css): dev, in package.json, through @fuzdev/fuz_css
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): dev, in package.json, through @fuzdev/fuz_ui
- [gro](https://docs.fuz.dev/projects/gro): dev, in package.json, through @fuzdev/gro
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/mdz

## What it declares from outside the stack

- peer, in package.json: esm-env
- optional peer, in package.json: @types/estree, @types/node, svelte

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. fuz_util is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. fuz_util is among the repos whose check script runs gro's check.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. fuz_util is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. fuz_util is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. fuz_util is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.
