# Coherence section

`/coherence` is how agent-written work goes wrong and what holds each
failure: several pages over one data file, `coherence.ts`. The pattern it
shares with the other data pages (one typed file is the page, each claim
links a public artifact, `claims_checked` and `reviewed`) is in the root
`CLAUDE.md` § The data pages.

## The data

`coherence.ts` holds failures as rows, the ladder's rungs (person, session,
written, tool, shape) as columns, a hold in each cell, and the inventories
some holds point at: rules that moved down the ladder, oracle comparisons,
actions kept with a person, and gates. Each failure row has its own
`reviewed` flag. The section's prose (`intro`, `passages`, each family's
`summary`) is in the data file too.

## Pages

`coherence_pages.ts` lists them, for headings, the sidebar and the links
between pages. A page does one job, so a new table or family is a new page,
not a longer one. The index shows a table as its matrix of marks, each row
leading to its entry on the table's page, and never the entries. A page that
only regroups records other pages show is not added: a record has one entry,
and a view earns a page by answering a question the entries don't, as the
gaps do.

## Holds

- **The rung is a hold's strength and its status is only its coverage**:
  `throughout` or `in_places`. A hold in places says what it leaves out in
  `gap`, and a test holds the two together, so what is not done never hides
  in `does`.
- **A rung that cannot hold a failure** is an `UnreachableHold`, which
  carries a reason and nothing else.
- **A blank cell** means nothing at that rung is aimed at the failure. The
  holds that apply to every row (review after landing, the gate) are listed
  once.
- **A `wanted` line carries its source**: the public place a project's own
  docs state the intent, which the evidence task resolves, and a line with
  no such place is not written.
- **The opening is mdz**, and a paragraph of it that cites something is an
  evidence entry like any other. A paragraph that names a project is in that
  project's lens.
- **A claim whose evidence is not public stays off the page**: the agent
  harness's settings, and anything that rests on the maintainer's word. Of
  the deny rules the page says what fuz_repos's docs do (the settings they
  recommend deny a raw push, and a prefix rule has a gap) and nothing more.

## Tables

- **Gates and oracle comparisons are written in the data file by how soon a
  check reports** (`RunWhenId`), not by how much it catches: in the local
  gate, in CI on a push, in CI on a timer, before a release, or when someone
  runs it. The oracles page then groups them by project. A comparison with parts at
  several of these lists each part, and a part that runs in another repo's
  CI says so.
- **An oracle row may list disciplines**: what keeps its result meaning what
  it says (scoped, pinned, run live, sorted, cataloged), each a sentence
  with the place the project's docs say so. A row lists one only where a
  doc states it, so a discipline that is absent is not a claim that the
  project lacks it.
- **A gate row that speaks of a class of repos names it** (`where_class`),
  and the page lists the class's members from the snapshot
  (`projects/repo_classes.ts`). A class says only what the snapshot shows: a
  repo that reaches the same check through a script its check script calls
  is not a member, so the row names it in words. gro's own repo runs the
  check as `./dist/gro.js check`, which counts. A class of CI steps counts
  a command a change is held to: in a workflow that a pull request or a push
  of more than tags starts, in a job with no condition, in a step that fails
  its job, and not a shell comment.
- **An oracle row's project** is the one its `project` text names:
  `oracle_comparison_owner` refuses a row that names no stack project or more
  than one.

## Probes

A row of the gates or oracles table may carry probes (`probe.ts`, in
`src/routes/`): a string that a check script or CI step of a repo must have
or must not have, or a named file that must exist and, where the probe gives
a string, have it. A file probe has no `lacks`. An oracle row carries them
per run, so each says when the comparison runs, and a discipline of a row
may carry its own. A line of `/verify` and a falls-short line of `/values`
carry probes the same way (`ClaimLine` in `probe.ts`).

- **Where each is checked**: a probe of a check script or a workflow against
  the snapshot, by `src/test/probe.test.ts`, in the gate; a probe of a file
  by the evidence task.
- **Write one for a new row**, as short as will fail when the row stops
  being true, with no version or count in it. A test holds every run of a
  comparison to a probe, a run in CI to a step in a workflow that runs on a
  change, a run on a timer to a step in a workflow with a schedule, a run by
  hand to no CI step, and a gate to a probe or a class.
- **A probe that passes** says a command is still wired where the row says,
  not that the check is sound.
- **The full account of a probe is on the gates page** (`passages.probes`).
  The glossary defines the word, and every other page links to one of the
  two instead of explaining it again.
- **A probe reads only the text it names.** A `lacks` does not see the same
  thing reached through another script or switched on by an environment
  variable, so prefer the string of the call itself over a name that also
  appears in a comment. A probe of a CI step does not read what starts its
  workflow, so a run on a timer names its workflow's file, and adds a `lacks`
  for the workflow that runs on a push where that one leaves the check out.
