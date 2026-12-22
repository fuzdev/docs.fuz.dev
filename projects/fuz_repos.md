# fuz_repos

> tooling · ready · TypeScript, Rust · https://repos.fuz.dev/

[fuz_repos](https://github.com/fuzdev/fuz_repos) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-20, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_repos

Listed below: 1 consumer, 5 dependencies, 4 more for development, 4 holds, 6 gate entries, 3 kept actions.

In brief:

- Check: `gro check`, its `check` script
- Used by: zzz
- Kept with a person: [Force-push or rewrite the main branch](https://docs.fuz.dev/coherence/actions#action-force-push-or-rewrite-the-main-branch); [Push a tag, which starts a release in CI for tsv and gro](https://docs.fuz.dev/coherence/actions#action-push-a-tag-which-starts-a-release-in-ci-for-tsv-and-gro); [Create a remote branch](https://docs.fuz.dev/coherence/actions#action-create-a-remote-branch)

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

It is among the repos whose check script runs gro's check; with a CI step, on a push or a pull request, that runs gro's check with --workspace; with an exports map in package.json, and a CI step, on a push or a pull request, that runs gro's check with --workspace; with a CI step, on a push or a pull request, that runs gro's check with --build; with a CI step, on a push or a pull request, that runs gro's check with --lint; with a Cargo workspace at the root.

Its CI workflows:

- `.github/workflows/check.yml` runs on push (branches main), pull_request (branches **), workflow_dispatch

Quoted from the repo's own files. Nothing here says which command is the gate: where this site says that, it is on its [gates](https://docs.fuz.dev/coherence/gates) page.

## What uses it

- [zzz](https://docs.fuz.dev/projects/zzz): runtime, in Cargo.toml (path), through fuz_git, fuz_repos

## What it uses

- [fuz_css](https://docs.fuz.dev/projects/fuz_css): peer, in package.json, through @fuzdev/fuz_css
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): peer, in package.json, through @fuzdev/fuz_ui
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro): peer, in package.json, through @fuzdev/gro
- [blake3](https://docs.fuz.dev/projects/blake3): dev, in package.json, through @fuzdev/blake3-wasm
- [fuz_code](https://docs.fuz.dev/projects/fuz_code): dev, in package.json, through @fuzdev/fuz_code
- [mdz](https://docs.fuz.dev/projects/mdz): dev, in package.json, through @fuzdev/mdz
- [svelte-docinfo](https://docs.fuz.dev/projects/svelte-docinfo): dev, in package.json, through svelte-docinfo

## What it declares from outside the stack

- runtime, in Cargo.toml: argh, serde, serde_json, thiserror, toml
- peer, in package.json: @sveltejs/kit, svelte

## Holds that name it

- [Tool: Busy detection and rebase on push](https://docs.fuz.dev/coherence/sessions#collide-tool) (in places), for the failure "Two sessions collide"
- [Tool: Checks at the edges](https://docs.fuz.dev/coherence/sessions#leak-tool) (in places), for the failure "Private content reaches a public repo"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"
- [Shape: A push tool that cannot](https://docs.fuz.dev/coherence/sessions#irreversible-shape) (in places), for the failure "An unattended session does something irreversible"

## Gates

- [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change): Type errors, regressions, style drift, and an install that no longer matches the lockfile. fuz_repos is among the repos whose check script runs gro's check.
- [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change): A generated file that no longer matches its source, and in a library a package exports map that no longer matches its source files. fuz_repos is among the repos whose check script runs gro's check.
- [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change): Lint and test failures and broken doc links. fuz_repos is among the repos with a Cargo workspace at the root.
- [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI): A broken build. fuz_repos is among the repos with a CI step, on a push or a pull request, that runs gro's check with --build.
- [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI): Lint errors. fuz_repos is among the repos with a CI step, on a push or a pull request, that runs gro's check with --lint.
- [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI): Uncommitted output and a TODO Markdown file at the repo root. fuz_repos is among the repos with a CI step, on a push or a pull request, that runs gro's check with --workspace.

## Actions kept with a person

- [Force-push or rewrite the main branch](https://docs.fuz.dev/coherence/actions#action-force-push-or-rewrite-the-main-branch) (tool refuses, permission rule): The push tool only fast-forwards, and the agent settings its docs recommend deny a raw push.
- [Push a tag, which starts a release in CI for tsv and gro](https://docs.fuz.dev/coherence/actions#action-push-a-tag-which-starts-a-release-in-ci-for-tsv-and-gro) (tool refuses, permission rule, dry run by default): The push tool never sends a tag, and the agent settings its docs recommend deny a raw push. The release script of tsv pushes its own tag, and changes nothing without an explicit flag.
- [Create a remote branch](https://docs.fuz.dev/coherence/actions#action-create-a-remote-branch) (tool refuses, permission rule): The push tool refuses to create one from an agent's shell, and the agent settings its docs recommend deny a raw push.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to. Renaming a heading or changing a string below breaks the record beside it.

- cited: [`docs/repos.md#busy-detection`](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#busy-detection), by [Two sessions collide, Tool: Busy detection and rebase on push](https://docs.fuz.dev/coherence/sessions#collide-tool)
- cited: [`docs/repos.md#agents-push-through-repos-push`](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#agents-push-through-repos-push), by [Two sessions collide, Tool: Busy detection and rebase on push](https://docs.fuz.dev/coherence/sessions#collide-tool); [An unattended session does something irreversible, Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool); [An unattended session does something irreversible, Shape: A push tool that cannot](https://docs.fuz.dev/coherence/sessions#irreversible-shape); [Glossary: deny rule](https://docs.fuz.dev/glossary#deny-rule)
- cited: [`docs/repos.md#fetching`](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#fetching), by [Private content reaches a public repo, Tool: Checks at the edges](https://docs.fuz.dev/coherence/sessions#leak-tool)
- cited: [`docs/repos.md#repos-push-the-gateway`](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#repos-push-the-gateway), by [An unattended session does something irreversible, Shape: A push tool that cannot](https://docs.fuz.dev/coherence/sessions#irreversible-shape); [Actions kept with a person: Force-push or rewrite the main branch](https://docs.fuz.dev/coherence/actions#action-force-push-or-rewrite-the-main-branch); [Actions kept with a person: Push a tag, which starts a release in CI for tsv and gro](https://docs.fuz.dev/coherence/actions#action-push-a-tag-which-starts-a-release-in-ci-for-tsv-and-gro)
- cited: [`docs/repos.md#--new-branch`](https://github.com/fuzdev/fuz_repos/blob/main/docs/repos.md#--new-branch), by [Actions kept with a person: Create a remote branch](https://docs.fuz.dev/coherence/actions#action-create-a-remote-branch)
