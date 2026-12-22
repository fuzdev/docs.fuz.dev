# docs.fuz.dev

> experimental AI-generated docs and skills for Fuz, a zippy stack for human agency

docs.fuz.dev is a static site and the source of two agent skills for the
[Fuz](https://fuz.dev/) ecosystem, written by agents for both people and
agents to read.

**Website**: [docs.fuz.dev](https://docs.fuz.dev/)

For coding conventions, see Skill(fuz-stack).

## The site

Each section is a route and a directory of `src/routes/` by the same name:

- **`/skills`** - the `fuz-stack` and `grimoire` skills and their references,
  rendered with mdz from `skills/` through generated routes, each also
  served as the Markdown file it is, with `/llms.txt` as the index of those
  files. Rules: `src/routes/skills/CLAUDE.md`
- **`/coherence`** - how agent-written work goes wrong and what holds each
  failure: a grid, a page per family of failures, the ladder with a page per
  rung, a page per table, the gaps gathered, and what runs when, all from
  `coherence/coherence.ts`. Rules: `src/routes/coherence/CLAUDE.md`
- **`/values`** - the values the Fuz stack is measured against,
  from `values/values.ts`. Rules: § Values
- **`/verify`** - what a reader can check of what the stack publishes,
  without taking the publisher's word, from `verify/verify.ts`. Rules:
  § Verify
- **`/projects`** - a page per project of the stack, each also served as
  Markdown for an agent to load, and pages across it (layers, dependencies,
  checks, third-party code, what this site reads of each repo), all computed from
  the coherence, values and verify data, a committed snapshot of the stack
  repos' own files, and how the stack page files each project. Rules:
  `src/routes/projects/CLAUDE.md`
- **`/glossary`** - the words the site and the stack use in a sense of their
  own, from `glossary/glossary.ts`. Rules: § Glossary
- **`/tools`** - browser tools, listed in `tools/tools_manifest.ts`;
  `/tools/hash` is BLAKE3 and SHA hashing
- **`/about`** - what holds the site's claims: the records of the data pages
  counted by what holds each (a probe, a link only, neither), with each
  page's dates and review state, and the records nothing holds by name, from
  `about/claims_summary.ts`

**A section's `CLAUDE.md` holds its rules.** Read it before changing the
section's data, its pages, or its tests in `src/test/`. Probes (`probe.ts`,
`src/test/probe.test.ts`) serve the coherence, values and verify data; the
rules for writing one are in `src/routes/coherence/CLAUDE.md` § Probes.

**No blog, and no writing in a person's voice.** Fuz does not use agents to
imitate human writing, as a matter of taste, so the blog form is off limits
here: no posts, essays, opinion or narrative, and no first-person voice. The
site's kinds of page are the ones above, each a form a machine can be held
to: rules an agent loads, claims that link their evidence, views computed
from data and from the repos' own files, definitions, and tools. A page
states what is so and where that can be checked; it does not argue, tell a
story or persuade. An idea that needs an argument is a person's to write
elsewhere.

How far each section has been reviewed differs. The site says once, on the
landing page, that it is machine-written and inconsistently reviewed, with
the claims counted by what holds each under it; `/coherence`, `/values`,
`/verify` and `/glossary` each carry their own review flags and the date
their claims were checked.

What the stack is belongs to [fuz.dev/stack](https://www.fuz.dev/stack), and
each package's API docs to its own site. This repo keeps no copy of either:
no aggregated API docs and no description of a project. It does keep three
things read from
elsewhere, each written or held by a task where the siblings are checked
out:

- the stack page's project names and repos, in `stack_projects.ts`
- how the stack page files each project (layer, status, languages, site), and
  the foundations it names, in `projects/stack_facets.json`
- what each repo's own files declare, in `projects/stack_snapshot.json`

## Gro commands

```bash
gro check      # typecheck, test, gen --check, format --check (run before committing)
gro typecheck  # typecheck only (faster iteration)
gro test       # run tests with vitest
gro gen        # regenerate the skill routes from skills/, what cites each skill doc, and the sidebar manifest
gro build      # build for production (static adapter)
gro deploy     # build, commit, and push to the deploy branch (the maintainer's)
gro task --allow-read=.. src/routes/evidence_check.task.ts # resolve the claims' links and file probes against sibling checkouts
```

The snapshot task rereads the stack repos into the committed files (`--check`
compares and writes nothing). On gro it runs `git` and a rustup
`cargo`, which read their own files under the home directory:

```bash
gro task --allow-read=..,$HOME/.rustup --allow-run=git,cargo '--allow-run-env=RUSTUP_*,CARGO_HOME' --allow-run-in=$HOME/.rustup/toolchains --allow-write=src/routes/projects src/routes/projects/stack_snapshot.task.ts
```

The two tasks are the commands that need the sibling repos.

## Reading other repos

Data derived from another repo of the stack follows these rules:

- **A gen reads only this repo**, committed files included. So `gro check`
  and CI check generated files for drift with nothing checked out beside it.
- **A task may read any stack repo at `../name`**, and the stack page's repo.
  One that derives data writes a committed, dated file that pages and gens
  then read, and takes `--check` to compare without writing. No task runs in
  the gate.
- **A task that writes a file reads a sibling at its main branch**
  (`origin/main` as the checkout last fetched it), through git, so a sibling
  may be mid-work and nothing uncommitted or unpushed is published as the
  repo's. Where it must read the working tree it first refuses a tree that
  differs from the main branch there. The evidence task writes nothing and
  reads working trees, which its module doc says.
- **A committed file records what was read and where**: the day, and the
  commit of each repo, which a page uses for links that do not move. Neither
  is part of what `--check` compares.
- **No versions and no counts go in**, so a file changes when a relationship
  does and not on every release. Data that changes on every commit
  (measurements, test counts) does not belong in these files.
- **A task fails and writes nothing when it cannot read or place
  something.** What it drops silently is how a page ends up wrong.

## Layout

Beside the section directories:

```
skills/                   # the skill sources (see "Skills" below)
src/
├── lib/                  # DataInput.svelte, the input the hash tool reads
├── routes/
│   ├── +layout.ts        # prerenders every page
│   ├── +layout.svelte    # the shell every page sits in
│   ├── +page.svelte      # landing page: the disclaimer, the claims counted, the sections, the grid in small
│   ├── +page.server.ts   # what the landing page shows of the data, computed at build
│   ├── llms.txt/         # the index of the skills' Markdown files and the projects' briefs, for agents
│   ├── site_sections.ts  # the site's sections: name, emoji, one-line summary
│   ├── SiteNav.svelte    # the sidebar, built from site_sections
│   ├── site_nav_manifest.gen.ts  # what the sidebar lists under /coherence, /projects, /glossary and /verify
│   ├── PageSections.svelte  # a page with a column listing its sections
│   ├── ClaimLines.svelte # a list of claim lines, each beside the projects it names
│   ├── data_pages.ts     # the data pages' routes as one literal type
│   ├── style.css         # the styles the data and projects pages share
│   ├── stack_projects.ts # the projects the data pages may name, with their repos
│   ├── evidence.ts       # the evidence link checker
│   ├── evidence_check.task.ts
│   └── probe.ts          # probes: what a file must show for a claim to stand (rules: coherence/CLAUDE.md)
└── test/                 # tests for the data files, the lens, the snapshot's rules, the probes, the evidence checker,
                          # the dependency and layers drawings, the skill backlinks, the claims counts, the approved
                          # dependencies, the project briefs, and llms.txt
```

## Site shell and sections

`src/routes/+layout.svelte` puts every page in fuz_ui's `AppShell`: a sticky
header (the breadcrumb, and on narrow screens the menu button) and
`SiteNav.svelte` as the sidebar, which opens as the shell's overlay on narrow
screens. The layout also sets the scroll padding that keeps an anchor's
target clear of the header.

- **`site_sections.ts` is the list of top-level sections**, each with an
  emoji and a one-line summary. The sidebar and the landing page both render
  it, so adding, renaming, or reordering a section is an edit there.
- **Under a section the sidebar lists what that section's own data names**:
  the skills and their references (`skills/skills_manifest.ts`), the tools
  (`tools/tools_manifest.ts`), the coherence pages, the stack-wide project
  pages and the projects, and for `/values`, `/verify` and `/glossary` the
  page's sections. A skill document's sections
  come from the skills manifest. The coherence pages, the projects, and the
  sections of `/glossary` and `/verify` come from `site_nav_manifest.ts`,
  generated from the data, so the layout every page shares loads a few names
  and not the data files. The stack-wide project pages come from
  `projects/project_views.ts`.
- **`PageSections.svelte` gives a page a column of its sections** on wide
  screens; at or below 1000px the sidebar lists them instead.
- **Routes are typed.** The manifests are literal (`as const`), so
  `resolve(family.path)` checks against the routes that exist, as
  `resolve_skill_route(skill.path)` does for the skills, whose routes are too
  many for one `resolve` call. Don't cast a path to get past `resolve`; emit
  or declare the literal.
- **Where a new page goes**: a view of one section's data is a page in that
  section; a page that reads several sections, as `/projects` does, or
  brings data of its own, is a section of its own. A view is a route, so it
  can be linked and read without scripts.
- **A page that shows only counts of the data loads them on the server**
  (`+page.server.ts`, as the landing page and `/about` do), so it ships the
  counts and not the data files they are computed from.

## The data pages

`/coherence`, `/values`, `/verify` and `/glossary` share one pattern, and new
pages of claims should follow it:

- **One typed data file is the page.** Every sentence in it is a claim about
  the stack, so a claim is corrected there and nowhere else. The renderer
  adds no claims of its own; a number or summary it shows is computed from
  the data.
- **Each claim links a public artifact**, as mdz, landing on the section
  that shows it. Each data file lists its links for the checker
  (`coherence_entries`, `values_entries`, `verify_entries`, `glossary_entries`).
  An entry also names its record for a reader and the page and anchor that
  show it, which is how a skill page links back to what cites it.
- **A claim a file or a CI step can show carries a probe**, on the record or
  the line it holds (`ClaimLine` in `probe.ts` is a sentence with its
  probes). A data file lists its probes for the checkers (`coherence_probes`,
  `values_probes`, `verify_probes`), and a test fails on a probe a list
  leaves out. A claim of status is the kind to probe: nothing published,
  inactive by default, not yet built.
- **A claim whose evidence is not public stays off the page**, as does one
  that rests on the maintainer's word.
- **`claims_checked`** is the date the claims were last checked against the
  repos, **`reviewed`** records the maintainer's review, and **`written_by`**
  names the model that wrote the file, which the page shows. Move the date
  only after re-checking; leave the review flags to the maintainer.
- **A small module names the page's sections or the section's pages**
  (`values_sections.ts`, `coherence_pages.ts`) for headings, the column, the
  sidebar, and the links between pages. `/verify` and `/glossary` name theirs
  in the data file (`verify_sections`, `glossary_groups`).
- **Its prose is claims, not an essay.** An intro or a passage says what
  the data shows and how to read it, as short as lets the page be read, and
  is evidence-linked like any other record.
- **A record whose fields are sentences is a record under a heading, not a
  table row**: labelled fields (`record-fields` in `style.css`), one claim
  to a line, under an anchor of its own. A table is for cells that are
  short values: counts, marks, names. A page of records opens with a small
  table or bar that indexes them, computed from the same data.
- **A record leads to the projects it names**, by the rule a project's page
  uses to list it (`record_projects` in `projects/project_mention.ts`):
  `ProjectLinks.svelte` for a record, `ClaimLines.svelte` for a list of
  lines.
- **A word the glossary defines is linked from structure**, a heading, a
  legend or a field's label, with `GlossaryLink.svelte`, whose term id is
  typed. Prose in the data is not linked word by word.
- **Every table sits in a scroller and no page scrolls sideways.** A table
  too wide for a phone scrolls inside its own box, or changes to cards by a
  container query, as the grid and the projects index do.
- **Tests in `src/test/`** hold the data's internal consistency.
- **Only projects the [Fuz stack page](https://www.fuz.dev/stack) announces
  are named.** `stack_projects.ts` is this site's list of them, each with its
  repos. The evidence task holds that list to the stack page, and every repo
  a link names to it. A project named only in prose is held by hand.

### Values

`src/routes/values/values.ts`: the values and the kind of thing each is
(gate, default, objective, budget, overarching), the orders that projects
state them in, how the order among the performance axes changes by context,
and recorded decisions where one value or performance axis beat another. The
page's views are the values with their kinds, the stated orders, performance
by context with efficiency under it, and the decisions grouped by the pair
they weigh (`decision_pairs`), the pairs decided both ways first. Each
section's intro is in `passages`.

A value's `shortfalls` are evidence lines: each links the public place that
shows the shortfall (a project's own statement that something is unfinished,
unmeasured or ungated, or a table of this site), with a probe where a file
has the text. A line says what a project's docs say, never that nothing else
in the stack does the thing.

### Verify

`src/routes/verify/verify.ts`: the checks a reader can run on what the stack
publishes without taking the publisher's word (content addressing, signing,
reproducible builds, the release log), each with what passing it shows,
where it is built, and what it leaves out. A project's page shows a `built`
or `limits` line alone, so each line names its project. A line that states a
status, or rests on a named audit or CI step, carries a probe. The page
opens with the checks against the projects their lines name
(`verify_index`), and each check is a section of its lines. It is its own
section because it brings its own data: it states no value and weighs none
against another.

### Glossary

`src/routes/glossary/glossary.ts`: one definition per term, grouped, each
with the public place the stack defines or most clearly uses the word, or
marked as this site's own usage. Where the sources use a word in more than
one sense, `also` names the others. A definition is a claim: its source is
resolved by the evidence task with the rest, and the page carries its own
`claims_checked` and `reviewed`. The terms are a literal list, so
`GlossaryTermId` types a link to one.

### Evidence check

`gro task --allow-read=.. src/routes/evidence_check.task.ts` resolves every evidence link in
the coherence, values, verify and glossary data against this repo and its sibling
checkouts: the file exists, and for Markdown so does the heading the link
names. It checks the probes of a file that the coherence, values and verify
data carry the same way, and holds `stack_projects.ts`, and the repos the
links name, to the stack page's list, read from the fuz.dev checkout. The
checker is `src/routes/evidence.ts`.

Run it after changing a data file, and when a cited repo renames a doc.
Of the links, `gro check` resolves only the ones to this site's own pages,
since the siblings aren't in CI; it also holds every repo a link names to
`stack_projects.ts`.

A link that resolves says the document exists, not that the sentence beside
it is true. A probe says more, and only for the part of a sentence a file
can show. When a cited repo's docs and its code disagree, the page follows
the code.

## Skills

Each skill lives in `skills/<skill-name>/` in the
[Agent Skills](https://agentskills.io/) format
([spec](https://github.com/anthropics/skills)): a `SKILL.md` with YAML
frontmatter, and optionally `references/*.md`, each with a one-line
`description` in its frontmatter.

- `fuz-stack` - coding conventions and patterns for `@fuzdev` TypeScript,
  Svelte 5, and Rust. Its `SKILL.md` lists its references by task.
- `grimoire` - the grimoire pattern: lore, quests, and arcs for cross-repo
  coordination, with the method for running an arc and the tooling rules as
  its references

The skills are what agents working in the stack actually load, and
`/coherence` cites them as evidence, so an edit to one is an edit to a rule.
After editing anything under `skills/`, run `gro gen`:
`src/routes/skills/skill_docs.gen.ts` discovers the skills and generates
their routes and the manifest. The pattern, and the mdz traps to avoid in
skill Markdown, are in `src/routes/skills/CLAUDE.md`.

## Key dependencies

- Svelte 5 and SvelteKit, with the static adapter
- fuz_css (@fuzdev/fuz_css) - styling and the design system
- fuz_ui (@fuzdev/fuz_ui) - the app shell, theming, and the stack's logos
- mdz (@fuzdev/mdz) - renders the skill docs and the evidence links
- fuz_code (@fuzdev/fuz_code) - syntax highlighting in the skill docs
- fuz_schema (@fuzdev/fuz_schema) - the tasks' `Args`, and the schema the snapshot is parsed with
- fuz_util (@fuzdev/fuz_util) - the SHA hashes and byte helpers of `/tools/hash`, and path helpers
- blake3 (@fuzdev/blake3-wasm) - hashing for `/tools/hash`
- svelte-docinfo - its Vite plugin analyzes `src/lib` as Vite starts, and fails on an exported name two of its modules share
- Gro (@fuzdev/gro) - task runner and toolchain

## Project standards

- TypeScript strict mode
- Svelte 5 with runes API
- tsv with tabs, 100 char width
- Node >= 24.14
- Private package (not published to npm)

## Related projects

- [`fuz.dev`](../fuz.dev/CLAUDE.md) - the Fuz homepage and the stack page
- [`fuz_css`](../fuz_css/CLAUDE.md) - semantic-first CSS framework
- [`fuz_ui`](../fuz_ui/CLAUDE.md) - UI components and the app shell
- [`mdz`](../mdz/CLAUDE.md) - the markdown dialect the skill docs render with
- [`gro`](../gro/CLAUDE.md) - task runner and toolchain
