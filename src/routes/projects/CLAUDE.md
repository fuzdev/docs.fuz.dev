# Projects section

Every project in `stack_projects.ts` has a page at `/projects/{name}`, built
by `project_page.ts` from three sources: a committed snapshot of the stack
repos' own files, how the stack page files the project, and the lens over
the coherence, values and verify data. None adds a claim. A sentence about a
project is written on a data page, and a project the data never names has a
page that says so.

A page opens with its heading beside a small drawing of the stack's layers
with the project picked out (§ The layers drawing), and then a brief: the
check command as the repo's own `CLAUDE.md` comments it, the docs to open
first, who uses the project, the actions kept with a person that name it,
its CI gaps, and how much of its files this site reads. Its sections follow
in the order a session about to change the repo needs them: how it is
checked, its docs and who consumes it, then what the data pages say, and
last what this site reads of it.

What would repeat from page to page, or bury the rest, is short or folded:

- **A gate that holds a project only by a class of repos** is a name in one
  line, and its own gates have entries (`class_gate_groups`).
- **What is declared only for development or a build** is a line of names,
  under a table of the rest. `/projects/dependencies` has each edge whole.
- **A check script that chains many commands**, a workflow's steps, and each
  file this site reads of a repo it reads much of are folded.

The rules for reading another repo are in the root `CLAUDE.md` § Reading
other repos; this file says how the snapshot task applies them.

## The snapshot

`stack_snapshot.task.ts` reads each stack repo at its main branch and writes
`stack_snapshot.json`. For each repo it holds:

- **An edge for each dependency on another project**, at the strongest kind
  the repo declares, from its root `package.json` and its `cargo metadata`.
- **What it declares from outside the stack**, by name, outside the dev
  tables.
- **Whether it has a root `package.json` and a root `Cargo.toml`**, its
  `check` script, whether its `package.json` has an exports map, and the
  lines of its `CLAUDE.md` that comment its check command (`check_lines.ts`):
  a line in a code block that is `gro check` or `npm run check` with a `#`
  comment, or whose comment says to run it before committing.
- **Its docs**, by path and first heading (`stack_docs.ts`): Markdown at its
  root other than the changelog, Markdown under `docs/` or `src/docs/`, and a
  `CLAUDE.md` or `SKILL.md` in any directory. A page lists the title and
  never what the doc says of the project.
- **Its workflows**: what triggers each, and each job's steps in file order,
  a step being a command or an action with how it is pinned, and whether it
  may fail without failing its job (`workflow_read.ts`, over
  `yaml_subset.ts`, which reads the YAML these files use and refuses the
  rest).
- **The commit it was read at.**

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
doc, or when the stack page changes. It does not fetch: run it after the
siblings are pulled.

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

### What it counts

- A registry crate is the stack's only when the stack may publish one by
  that name.
- What a test or tooling crate depends on (`xtask`, `testing_*`, a crate the
  release audit marks `dev_only`) is a dev dependency, whatever its manifest
  table says. A bench, debug or test-support crate under another name is not
  recognized, so what it uses is listed as the workspace's.
- No versions are recorded, an action's included, so the file changes when a
  relationship does.
- A package built into an ignored directory is in no committed manifest, so
  `stack_projects.ts` names those under `packages`.

### What a page says of it

A page quotes what the snapshot holds and does not say which command is the
gate. That is a claim, and belongs on a data page. The sentences a page
shows about the snapshot's limits are `snapshot_notes`, in
`stack_snapshot.ts`. The stack-wide pages drawn from the snapshot show them
in full; a project's page says when its repos were read and links the
stack-wide page.

## Consumers through another project

`dep_reach.ts` walks the declared edges past a project's own consumers, so
its page shows how far a change could travel. Each project it reaches is
given one shortest chain, a chain of required dependencies before a shorter
one with an optional link, and a dependency for development carries nothing
on. A chain is declarations, not use, which the page says beside the list
(`snapshot_notes.reach`). The reached projects are not consumers, so no count
includes them.

## The stack-wide pages

`project_views.ts` lists them. The layers page is a view of the facets, the
evidence page of the data files' links and probes, and the rest of the
snapshot, each across the whole stack:

- `/projects/layers` - each project in the layer the stack page files it
  under, drawn as a garden cut through the ground, then as a list, with the
  stack page's foundations (§ The layers drawing)
- `/projects/dependencies` - every dependency between the stack's projects:
  a drawing of the ones declared outside the dev tables (`dep_graph.ts`
  lays it out, each project below what it depends on, and `DepGraph.svelte`
  draws it), then every edge as a table
- `/projects/checks` - every repo's check script, how its `CLAUDE.md`
  comments it, the classes of repos with their members, its CI workflows,
  and the actions they use
- `/projects/third-party` - what each repo declares from outside the stack,
  and whether the fuz-stack skill's lists of approved dependencies name each
- `/projects/evidence` - what this site reads of every repo

`repo_classes.ts` computes the classes of repos from the snapshot. A gate row
that speaks of one names it in `where_class`.

## The layers drawing

`layer_garden.ts` lays the stack page's layers out top down in the page's
order, and `LayerGarden.svelte` draws them: sky, threads strung between two
stems, moss on a ground line, bands of soil, and rock.

- **The drawing is computed from the facets**, so a project or a layer the
  stack page adds takes its place with no edit, and nothing is placed by
  hand. The one rule that is this site's is which layer sits on the ground
  (`LAYER_GARDEN_SURFACE`): the layers listed before it hang in the air and
  the ones after it are soil. A stack page without that layer fails the
  layout, and a test holds the committed facets to having it.
- **Each project is its logo** from fuz_ui's `stack_icons`, linked to its
  page. The drawing names nothing the list under it does not.
- **Colors are fuz_css tokens**, so the drawing follows the theme, and the
  sky follows the color scheme through `light-dark()`: day in light, night
  with stars in dark.
- **What moves is decoration**: the stars and the tufts of grass, and only
  where the reader has not asked for reduced motion.
- **Stars and tufts are placed by a seeded generator**, so a build draws the
  same picture as the last.
- **Narrower than its smallest readable width, the drawing scrolls inside
  its own box.**
- **A project's page shows where it sits**: the same drawing `compact`,
  with no names, no links and no motion, the page's project drawn larger
  and ringed and the others faded, linked whole to `/projects/layers`. It
  floats beside the heading on a wide screen and follows it on a narrow
  one.

## What the site reads of a repo

`site_reads.ts` groups the data files' own links and probes by the repo each
is of: every file and heading a record cites, and every probe, with the
records that rest on it. A project's page lists its repos', by file
(`reads_by_file`), under "What this site reads of it", and
`/projects/evidence` lists every repo's. A session working in another repo
cannot see this site from there, so this is where a renamed heading or a
changed command can be checked against what it would break here.

- **A record is placed**: an evidence entry and a probe entry each name the
  record as a reader would, its page and its anchor (`EvidenceEntry`,
  `PlacedProbeEntry`), with the page's path typed as `DataPagePath`, so a
  link back to a record goes through `resolve`.
- **A link counts when it leads to a file of a repo under the stack's
  owner.** A link to a page of this site, or to another site, is no repo's
  file.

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
- **Named is weaker than approved.** A name is any backticked word of the
  list section shaped like a package or crate, so a feature flag a note
  mentions is read as a name too. It catches a dependency the list has never
  heard of, not one the list argues against.

## A project as Markdown

`/projects/{name}.md` serves a project's page as Markdown
(`project_brief.ts`), and `/llms.txt` lists every one. It is built from the
same `ProjectPage` as the page: a test holds its headings to the page's
sections, and every link in it is absolute, since the file is read apart
from the site. What an agent in the repo can open is given as a path from the
repo's root and not as a link, and each record of what the site reads is
linked once, in a numbered list the paths refer to, since a record rests on
many places.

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
- **`lens_record_kinds` places each kind of record the lens holds**: the
  section of a project's page that lists it, and the noun a count of it
  takes. The lens's size and sections are computed from it.
- **A record's probes are the exception**: a probe counts by the repo it is
  of, since its strings are commands, where `gro check` names no project.
- **A name is matched as a whole lowercase word** (`project_mention.ts`),
  or as a package under the stack's npm scope, so `fuz` is not found in
  `fuz_schema`, `fuz-stack` or `Fuz`, and never inside a link's URL.
- **A record about a class of repos** is in the lens only of a project its
  text names, as "the repos whose check script runs gro's check" names gro.
  A gate row of that kind reaches a member's page through `project_page.ts`,
  when the snapshot puts one of the project's repos in the class.

## The index's table

`/projects` is a table: a row for each project, by layer, and a column for
each thing its page lists (`project_columns`), each cell leading to that
section of the page. `project_counts` in `project_page.ts` computes the
counts from what the project's page lists: the projects on each side of its
dependencies, with those declared only for development or a build said
apart, and every record the lens and the class gates bring, by kind.
`project_row` sets them in the columns and adds what the site reads of the
project's repos, as places cited and probes. A repo's docs, third-party code,
and the check script and CI are not counted. A test holds each count to the page's
sections and each row to its counts. A cell is shaded by its count against
the largest in its column, and on a narrow screen a project is a card of
the counts it has.
