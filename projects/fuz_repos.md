# fuz_repos

> tooling · ready · TypeScript, Rust · https://repos.fuz.dev/

[fuz_repos](https://github.com/fuzdev/fuz_repos) as [this site](https://docs.fuz.dev) sees it: what the stack repos' own files declare, read on 2026-12-31, and every record of its [coherence](https://docs.fuz.dev/coherence), [values](https://docs.fuz.dev/values) and [verify](https://docs.fuz.dev/verify) pages that names the project or links it. It is computed and adds no claim of its own. For what the project is, see the [Fuz stack page](https://www.fuz.dev/stack). The same as a page: https://docs.fuz.dev/projects/fuz_repos

Listed below: 1 consumer, 5 dependencies, 4 more for development, 4 holds, 6 gate entries, 3 kept actions.

In brief:

- Check: `gro check`, which its `CLAUDE.md` comments: typecheck, test, gen and format checks: the TS half alone
- Used by: zzz
- Kept with a person: [Force-push or rewrite the main branch](https://docs.fuz.dev/coherence/actions#action-force-push-or-rewrite-the-main-branch); [Push a tag, which starts a release in CI for tsv and gro](https://docs.fuz.dev/coherence/actions#action-push-a-tag-which-starts-a-release-in-ci-for-tsv-and-gro); [Create a remote branch](https://docs.fuz.dev/coherence/actions#action-create-a-remote-branch)

## Its check script and CI

The `check` script of its `package.json`:

```
gro check
```

How its `CLAUDE.md` comments its check command:

- `gro check`: typecheck, test, gen and format checks: the TS half alone (line 15)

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

- `README.md`
- `CLAUDE.md`
- `CONTRIBUTING.md`: Contributing to Fuz

In its docs directory:

- `docs/publishing.md`: Publishing Guide
- `docs/repos.md`: The `repos` tool
- `docs/troubleshooting.md`: Troubleshooting

Paths are from the repo's root. A doc is a Markdown file at the repo's root other than its changelog, one under docs/ or src/docs/, or a CLAUDE.md or SKILL.md in any directory, by its first heading. Fixtures, vendored code, collected corpora and links to another file are left out, and so is a README below the root.

## What uses it

- [zzz](https://docs.fuz.dev/projects/zzz): runtime, in Cargo.toml (path), through fuz_git, fuz_repos

## What it uses

- [fuz_css](https://docs.fuz.dev/projects/fuz_css): peer, in package.json, through @fuzdev/fuz_css
- [fuz_schema](https://docs.fuz.dev/projects/fuz_schema): peer, in package.json, through @fuzdev/fuz_schema
- [fuz_ui](https://docs.fuz.dev/projects/fuz_ui): peer, in package.json, through @fuzdev/fuz_ui
- [fuz_util](https://docs.fuz.dev/projects/fuz_util): peer, in package.json, through @fuzdev/fuz_util
- [gro](https://docs.fuz.dev/projects/gro): peer, in package.json, through @fuzdev/gro
- only for development or a build: blake3, fuz_code, mdz, svelte-docinfo

## What it declares from outside the stack

- runtime, in Cargo.toml: argh, serde, serde_json, thiserror, toml
- peer, in package.json: @sveltejs/kit, svelte

## Holds that name it

- [Tool: Busy detection and rebase on push](https://docs.fuz.dev/coherence/sessions#collide-tool) (in places), for the failure "Two sessions collide"
- [Tool: Checks at the edges](https://docs.fuz.dev/coherence/sessions#leak-tool) (in places), for the failure "Private content reaches a public repo"
- [Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool) (in places), for the failure "An unattended session does something irreversible"
- [Shape: A push tool that cannot](https://docs.fuz.dev/coherence/sessions#irreversible-shape) (in places), for the failure "An unattended session does something irreversible"

## Gates

- fuz_repos, by the classes of repos above: [Types, tests, format and the install](https://docs.fuz.dev/coherence/gates#gate-types-tests-format-and-the-install) (every change); [Drift in generated files and the exports map](https://docs.fuz.dev/coherence/gates#gate-drift-in-generated-files-and-the-exports-map) (every change); [Format, lints as errors, tests and doc links](https://docs.fuz.dev/coherence/gates#gate-format-lints-as-errors-tests-and-doc-links) (every change); [Build](https://docs.fuz.dev/coherence/gates#gate-build) (CI); [Lints](https://docs.fuz.dev/coherence/gates#gate-lints) (CI); [A clean tree after the run, and no TODO docs at the root](https://docs.fuz.dev/coherence/gates#gate-a-clean-tree-after-the-run-and-no-todo-docs-at-the-root) (CI)

## Actions kept with a person

- [Force-push or rewrite the main branch](https://docs.fuz.dev/coherence/actions#action-force-push-or-rewrite-the-main-branch) (tool refuses, permission rule): The push tool only fast-forwards, and the agent settings its docs recommend deny a raw push.
- [Push a tag, which starts a release in CI for tsv and gro](https://docs.fuz.dev/coherence/actions#action-push-a-tag-which-starts-a-release-in-ci-for-tsv-and-gro) (tool refuses, permission rule, dry run by default): The push tool never sends a tag, and the agent settings its docs recommend deny a raw push. The release script of tsv pushes its own tag, and changes nothing without an explicit flag.
- [Create a remote branch](https://docs.fuz.dev/coherence/actions#action-create-a-remote-branch) (tool refuses, permission rule): The push tool refuses to create one from an agent's shell, and the agent settings its docs recommend deny a raw push.

## What this site reads of it

The files and headings of its repos that a record of this site cites, and the probes this site holds them to, by file. Renaming a heading or changing a string below breaks the records whose numbers follow it, which are listed last.

- `docs/repos.md`
  - cited at `#busy-detection`: 1
  - cited at `#agents-push-through-repos-push`: 1, 2, 3, 4
  - cited at `#fetching`: 5
  - cited at `#repos-push-the-gateway`: 3, 6, 7
  - cited at `#--new-branch`: 8

Records:

1. [Two sessions collide, Tool: Busy detection and rebase on push](https://docs.fuz.dev/coherence/sessions#collide-tool)
2. [An unattended session does something irreversible, Tool: Push deny rule and dry runs](https://docs.fuz.dev/coherence/sessions#irreversible-tool)
3. [An unattended session does something irreversible, Shape: A push tool that cannot](https://docs.fuz.dev/coherence/sessions#irreversible-shape)
4. [Glossary: deny rule](https://docs.fuz.dev/glossary#deny-rule)
5. [Private content reaches a public repo, Tool: Checks at the edges](https://docs.fuz.dev/coherence/sessions#leak-tool)
6. [Actions kept with a person: Force-push or rewrite the main branch](https://docs.fuz.dev/coherence/actions#action-force-push-or-rewrite-the-main-branch)
7. [Actions kept with a person: Push a tag, which starts a release in CI for tsv and gro](https://docs.fuz.dev/coherence/actions#action-push-a-tag-which-starts-a-release-in-ci-for-tsv-and-gro)
8. [Actions kept with a person: Create a remote branch](https://docs.fuz.dev/coherence/actions#action-create-a-remote-branch)
