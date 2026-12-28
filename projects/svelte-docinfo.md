# svelte-docinfo

> tooling · ready · TypeScript · https://svelte-docinfo.fuz.dev/

[svelte-docinfo](https://github.com/fuzdev/svelte-docinfo) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-28, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/svelte-docinfo

Listed below: 3 consumers, 13 more for development, 1 dependency, 7 more for development, 5 gate entries.

In brief:

- Check: `npm run check`, which its `CLAUDE.md` comments: typecheck, test, gen --check, format --check
- Used by: fuz_ui, fuz_util, gro; and 13 more for development or a build

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `npm run check`: typecheck, test, gen --check, format --check (line 12)

It is among the repos:

- whose check script runs gro's check
- with a CI step, on a push or a pull request, that runs gro's check with --workspace
- with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace
- with a CI step, on a push or a pull request, that runs gro's check with --build
- with a CI step, on a push or a pull request, that runs gro's check with --lint

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## Its own docs

At the root:

- `README.md`
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): optional peer, in package.json, through svelte-docinfo
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): optional peer, in package.json, through svelte-docinfo
- [gro](https://docs.fuz.dev/projects/gro): optional peer, in package.json, through svelte-docinfo
- only for development or a build: fuz-stack, fuz_app, fuz_blog, fuz_code, fuz_css, fuz_forge, fuz_repos, fuz_schema, fuz_template, mdz, tsv, zap, zzz

Through another project:

- fuz_app, through fuz_ui, by an optional dependency
- fuz_blog, through fuz_ui, by an optional dependency
- fuz_code, through fuz_util, by an optional dependency
- fuz_css, through fuz_util, by an optional dependency
- fuz_repos, through fuz_ui, by an optional dependency
- mdz, through fuz_util, by an optional dependency
- zzz, through fuz_ui, by an optional dependency

By one shortest chain of what the manifests declare outside their dev tables, through required dependencies where there is such a chain. A change can travel along it, and whether it does depends on what each project uses of the next.

## What it uses

- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- only for development or a build: blake3, fuz_code, fuz_css, fuz_ui, fuz_util, gro, mdz

## What it declares from outside the stack

- runtime, in package.json: @jridgewell/trace-mapping, commander, picomatch, tinyglobby
- peer, in package.json: svelte, svelte2tsx, typescript
- optional peer, in package.json: vite

## Gates

- svelte-docinfo, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)
