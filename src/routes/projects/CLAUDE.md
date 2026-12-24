# Projects section

Every project in `stack_projects.ts` has a page at `/projects/{name}`, built
by `project_page.ts` from three sources: a committed snapshot of the stack
repos' own files, how the stack page files the project, and the lens over
the coherence, values and verify data. None adds a claim. A sentence about a
project is written on a data page, and a project the data never names has a
page that says so.

On a project's page, what would repeat from page to page, or bury the rest, is
short or folded.

The rules for reading another repo are in the root `CLAUDE.md` § Reading
other repos; this file says how the snapshot task applies them.

## The snapshot

`stack_snapshot.task.ts` reads each stack repo at its main branch and writes
`stack_snapshot.json`. What it holds is `StackSnapshot`, in
`stack_snapshot.ts`: a `StackRepo` for each repo, and an edge for each
dependency on another project.

The same task reads the stack page's data into `stack_facets.json`: each
project's layer, status, languages and site, with the page's own gloss of
each status, and the foundations the page says the stack is built on, each
group with its items. A tagline, and the blurb of a layer or a foundation
group, stays on the stack page.

### Modules

- `stack_read.ts` is the reader. Each rule that turns a file into data is a
  pure, tested module beside it: `stack_edges.ts`, `check_lines.ts`,
  `stack_docs.ts`, `workflow_read.ts`, `stack_facets.ts`.
- `stack_snapshot.ts` and `stack_facets.ts` are the schemas. `stack_data.ts`
  parses the committed files with them and is what the pages read.
- The task imports the schemas and never the parsed files, so it can rewrite
  a file that no longer parses.

### When to rerun

Both files are committed and dated, and the gate never regenerates them.
`--check` compares them with the repos and fails on a difference. Rerun the
task when a stack repo changes a manifest, a workflow or the line of its
`CLAUDE.md` that comments its check command, or adds, moves or retitles a
doc, when the stack page changes, or when `stack_projects.ts` or one of the
reader's rules changes here. It does not fetch: run it after the siblings
are pulled. Then run `gro gen`, since the sidebar lists the sections of each
project's page, which follow from the snapshot.

### What it refuses

It reads through git, so a sibling may have uncommitted work. The stack
page's data is read the same way, from `src/routes/stack/stack.json`, the
JSON fuz.dev generates from its data module, so an edit to the stack page
reaches the facets once fuz.dev regenerates, commits, and pushes that file.
It refuses only where it must read a working tree: a repo whose `Cargo.toml`
files differ from the main branch, or whose workspace takes in a crate the
main branch does not have, since `cargo metadata` reads the working tree.

It fails and writes nothing when it cannot place a name it should know: an
`@fuzdev` package that maps to no project, a crate path that leads off the
stack, a git source that names a stack crate, a workflow it cannot read
whole, or a stack page whose projects are not this site's list.

A package built into an ignored directory is in no committed manifest, so
`stack_projects.ts` names those under `packages`.

### What a page says of it

A page quotes what the snapshot holds and does not say which command is the
gate. That is a claim, and belongs on a data page. The sentences a page
shows about the snapshot's limits are `snapshot_notes`, in
`stack_snapshot.ts`. The stack-wide pages drawn from the snapshot show them
in full; a project's page says when its repos were read and links the
stack-wide page.

A page lists a doc's title and never what the doc says of the project.

## The stack-wide pages

`project_views.ts` lists them. The layers page is a view of the facets, the
evidence page is a view of the data files' links and probes, and the other
pages are views of the snapshot, each across the whole stack.

## What computes what

- `dep_reach.ts` walks the declared edges past a project's own consumers, so
  its page shows how far a change could travel. The reached projects are not
  consumers, so no count includes them.
- `site_reads.ts` groups the data files' own links and probes by the repo each
  is of: every file and heading a record cites, and every probe, with the
  records that rest on it.
- `repo_classes.ts` computes the classes of repos from the snapshot. A gate row
  that speaks of one names it in `where_class`.

## The layers drawing

`layer_garden.ts` lays the stack page's layers out top down in the page's
order, and `LayerGarden.svelte` draws them.

- **The drawing is computed from the facets**, so a project or a layer the
  stack page adds takes its place with no edit, and nothing is placed by
  hand. The one rule that is this site's is which layer sits on the ground
  (`LAYER_GARDEN_SURFACE`): the layers listed before it hang in the air and
  the ones after it are soil. A stack page without that layer fails the
  layout, and a test holds the committed facets to having it.
- **What moves is decoration**: the stars and the tufts of grass, and only
  where the reader has not asked for reduced motion.

## The approved dependencies

`approved_deps.ts` reads the names the fuz-stack skill's two references give
in their list sections and sets them against what each repo declares.

- **The Rust list says it mirrors the manifests**, so a crate a repo declares
  outside its dev tables that the list does not name fails
  `src/test/approved_deps.test.ts`: name it in the reference, where the list
  is kept. A repo whose workspace the list leaves to a list of its own is
  named in `approved_list_exempt`, with the list's words for why.
- **The npm list says it leaves out what only one repo's domain needs**, so a
  package it does not name is shown on the page and fails nothing.

## A project as Markdown

`/projects/{name}.md` serves a project's page as Markdown
(`project_brief.ts`), and `/llms.txt` lists every one. It is built from the
same `ProjectPage` as the page: a test holds its headings to the page's
sections, and every link in it is absolute, since the file is read apart
from the site.

## The lens

`project_lens.ts` computes, for each entry of `stack_projects.ts`, every
record of the coherence, values and verify data that names the project or
links it: one of its repos, or for the project this site is, a skill route.
`/projects/{name}` renders the lens and links each record back to where it
lives. The glossary is not read.

- **A record is searched whole**, every string in it. A test walks every
  string of what the lens reads to hold that, and holds every other string
  of the three data files to naming no project. The test names each export
  of those files as read by the lens or outside it, so a new export fails
  until it is placed.
- **A record's probes are the exception**: a probe counts by the repo it is
  of, since its strings are commands, where `gro check` names no project.
- **A name is matched as a whole lowercase word** (`project_mention.ts`),
  or as a package under the stack's npm scope, so `fuz` is not found in
  `fuz_schema`, `fuz-stack` or `Fuz`, and never inside a link's URL.
