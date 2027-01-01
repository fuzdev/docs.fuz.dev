---
name: grimoire
description: Start, navigate, and maintain a grimoire — a private markdown meta-repo that coordinates work across sibling repos through lore (per-repo planning context), quests (tracked goals), and arcs (a quest's open job, run across many sessions). Use when setting up a grimoire, and in a workspace that has one when reading or updating lore and quests, choosing between a lore TODO and a quest, opening, picking up, handing off or closing an arc, running a tending pass over stale docs, or adding a check on what the docs claim.
license: 0BSD
metadata:
  author: ryanatkn
  version: 0.1.0
---

# Grimoire

A grimoire is a private, markdown-only meta-repo that sits beside the repos
it coordinates and holds what they cannot: what was decided and why, what is
next, and what connects to what. Nothing in it deploys. Its `CLAUDE.md` files
carry the context agents load, and the only code in it is its own tooling:
checks, surveys, and a memory sync.

**Why**: units of work cut across repos, and planning artifacts don't belong
in implementation repos. A grimoire gives that work a home, and gives
stateless agent sessions the context to orient across a whole set of repos.

**Patterns, not a spec**: these are patterns one person's grimoire, spanning
private and public repos, has proved out in practice. Adopt what fits, rename
or drop what doesn't, invent what's missing. Conventions sharpen through use:
practice exposes a gap, a mistake reveals it, the fix becomes guidance, and
existing docs converge on it. A team's grimoire is a design, not practice:
each participant would keep their own and negotiate vocabulary at the
boundary, since taste doesn't merge.

## Layout

```
workspace/
├── CLAUDE.md          # the workspace file, loaded in every session
├── {repo}/            # each repo, with its own CLAUDE.md and docs
└── grimoire/
    ├── CLAUDE.md      # what this grimoire is, its own rules, where things are
    ├── lore/          # planning context, one entry per subject, and their index
    ├── quests/        # tracked goals, with their index and format
    ├── memory/        # agent memory, mirrored per repo to make it durable
    ├── tending/       # upkeep of the grimoire's own docs: backlog and history
    └── ...            # the repo registry, and the checks that read it
```

Docs come in layers, and a fact lives in one of them:

- **The workspace file** is loaded in every session: a map of the projects
  with a line each, the rules that hold in every repo (when to ask, how work
  lands, what stays the operator's), and pointers into the grimoire. The
  **operator** is the person the sessions work for. Where the workspace
  directory is not itself a repo, the file is kept in one and linked or
  synced into place.
- **Each repo's own docs** hold implementation context: commands, structure,
  API. They are that repo's content, so in a public repo they never mention
  the grimoire (the membrane, under Key Concepts).
- **The grimoire** holds planning, design, and cross-repo strategy.

**Lifecycle**: raw agent memory distills into lore, lore feeds quests and
implementation, and settled understanding graduates into each repo's own
docs and published docs. **Graduation** moves content and does not copy it:
the text that graduated is deleted from the earlier stage, which keeps what
the later one doesn't carry.

**Starting one**: create the repo beside the others, write the workspace
file's project map, give the grimoire a `CLAUDE.md` that says what it is,
and add a lore entry for the project in hand. Everything below is added when
a need shows up and not before: a split-out lore file, a quest when a goal
will take more than one session, a check when a claim keeps drifting.

**Landing in one**: read the grimoire's `CLAUDE.md` first. It and the indexes
describe that grimoire, and they are the authority where they differ from
this skill. Then start from the Work Loop.

## Core

### Lore (`lore/{subject}/`)

The grimoire's planning context for one subject: usually a sibling repo, but
also an org, a skill, a concept with no repo yet, or a long-term vision. It
holds what doesn't belong in the implementation: the subject's role among
the others, decisions and their reasoning, cross-repo relationships, what's
next. The test is whether lore adds something the repo doesn't say. Restating
the repo verbatim is a liability, because the copy drifts; a distilled
summary that lore's own reasoning needs can stay.

`lore/CLAUDE.md` indexes every entry, a line each. A repo with little
planning context needs no entry, and a reference checkout (a spec fork, a
comparison codebase) never gets one.

**Lore and repo docs** work as a pair. A repo's own `docs/` is the settled
layer: short reference pages that say what is (the mechanism, the commands,
the rules, how to read the output). Lore has wider scope and more noise:
reasoning at length, dated decisions, explorations, open questions,
measurement logs. What settles graduates into the repo's docs, and lore
keeps the reasoning and history.

**Growth**: an entry for a repo usually starts as the pair, `CLAUDE.md` for
understanding and `TODO.md` for action; a seed with nothing decided can be a
`TODO.md` alone. Split out a `TODO_{topic}.md` when a topic outgrows its
section, and add the files below as the subject demands. Don't build
structure speculatively.

**Lore CLAUDE.md** has a predictable shape, every part optional: a title and
a one-line summary, a line with the repo's path and a freeform status
(active, design, dormant), and a paragraph on the subject's role among the
other projects. Then `## Decisions` (why, not what), `## Lore Docs` (a table
or list of every file and subdirectory in the entry with a one-line purpose;
an entry may keep that index in its `TODO.md` when `CLAUDE.md` says so), and
`## See Also` (related lore, quests, upstream and downstream projects).

It never holds build commands, file structure, or API surface (the repo's
`CLAUDE.md`), nor progress and metrics that go stale (`TODO.md`). A file
reference meant to be followed is a bare `./` or `../` path, which asserts
that it resolves, so a check can hold it; backtick a path that only
illustrates.

**TODO.md** is forward-looking: tasks and design exploration at any level of
progress or speculation. The `TODO_` prefix marks active thinking about the
future, not strictly a task list. Common sections, all optional: `## Status`
(where the work stands, for the next session), `## Active` / `## Planned`
(checkboxes), `## Deferred`, `## Shipped` (brief, dated). An item is
`- [ ] **Title** — description`, done as `- [x]` with a date and what was
done, and one that belongs to a quest links it.

**Splitting**: move a topic into `TODO_{topic}.md` (`TODO_auth.md`,
`TODO_release.md`) when it is a separate domain, has grown into a design
exploration with its own narrative, or serves a different reader (an
investigation, a release checklist). Split files are self-contained, each
shaped to its content.

**DECISIONS.md** is the entry's record of rulings: what was decided, why, and
who decided it, the operator's ruling or a session's own call. Create it once
an inline `## Decisions` section outgrows a few entries. An entry is dated
and states what holds now, naming the rejected option when it isn't obvious.
When a decision is reversed, fold the reversal into its entry with its date,
instead of stacking a new entry under it. An entry leaves when the code makes
its reason obvious, or when it has graduated into the repo's docs; until then
it stays, so the question isn't reopened blind.

**Other files an entry grows**, each when the need shows up: `HISTORY.md`
holds closed efforts, distilled, under dated headings. An archive file holds
text moved verbatim out of a live doc, its header naming that doc and saying
it is no resume point. An evidence directory holds the scripts and results
the entry's docs cite.

**No handoff files, session prompts, or session scratch in lore.** Lore keeps
the state a next session resumes from (a `## Status` section), not a prompt
to paste. A handoff message goes to the operator in the session. Subagent
briefs, reports, logs, and patches stay in a scratch directory outside the
grimoire, and lore gets the result: the number, the verdict, the command.
What a doc cites as evidence is the exception, kept in an evidence directory.

### Quests (`quests/`)

Tracked goals with a lifecycle. A quest is one goal with an end, worth
carrying across sessions, in one repo or many: a goal that takes more than
one session is a quest. A repo's standing list of work items is not one and
stays in its lore `TODO.md`, as do a topic's backlog and design notes. The
two link and never duplicate: a lore item links its quest, a quest links lore
for design context, and a TODO item that grows into a goal of its own becomes
a quest and leaves a link behind.

A quest is a markdown doc that opens with its fields:

```md
- **Quest**: the quest's id, only on a quest that lives outside `quests/`
- **Status**: open | active | checkpoint | blocked | done, then an optional note
- **Arc**: the open job, `repo @ branch`, only while one is open
- **Repos**: which repos this touches
- **Depends**: quest IDs that must complete first
- **Blocks**: quest IDs waiting on this one
- **Urgency**: low | mid | high
- **Effort**: S | M | L
- **Uncertainty**: low | mid | high
- **Impact**: low | mid | high
```

The `Status` field is required, and so is `Quest` on a quest outside
`quests/`. Declare the other fields when they say something: the four
estimates are optional, and a tool reports a missing one as missing, never as
a default. Where a check reads a field (a dependency graph over `Depends` and
`Blocks`), keep it to ids or links: prose in a parsed field is skipped
silently, which hides the intent, and a lone word can be read as an id.

The body has one shape. `## Goal` always: what success looks like, which is
what `done` is judged by. `## Tasks` (checkboxes), or in its place a
`## Ladder` of ordered rungs, each landing as one or more commits.
`## Notes` (decision log, observations, blockers) when there are any. Once
there is a state to resume, or something to say about what may start,
`## Status`, the resume state: with the docs it names, a fresh session needs
nothing else to continue. A quest with an arc adds `## Gates`, a `## Ledger`
of open and declined items, and a `## Landed` log.

**Where a quest lives**: a cross-repo quest is `quests/{slug}.md`; a group
gets a short prefix dir with a `CLAUDE.md` overview and numbered files
`{prefix}/{prefix}-{n}_{slug}.md`. A quest in one repo lives with that repo's
lore (`lore/{project}/TODO_{topic}.md`) and declares its id with the `Quest`
field. `quests/CLAUDE.md` holds the conventions and the index, which is the
only discovery mechanism: every quest is listed there, wherever its doc
lives, and a check can hold the index to the files. An index row is a
pointer. The quest's state stays in its fields.

**Status**: `open` is a quest with no job on it; its Status section, where it
has one, says whether it is parked, designed, or ready to start.
`active` carries an `Arc`, its open job (see Arcs).
`checkpoint` is a quest stopped on something only the operator can do (a
manual check, a deploy, a pick among options, a ruling), and the note says
what. `blocked` waits on a dependency or on something outside the work.

**Done**: synthesize what was learned into lore. Update how the lore models
the domain; don't just append a summary. Add a short `quests/HISTORY.md` entry
(repos, what was done, key choices), delete the quest file, and fix
cross-references and the index. A quest whose doc lives in lore closes the
same way: its doc is distilled into that entry's docs and deleted.
Repo-local leftovers stay in lore TODOs, since they were never copied into
the quest; git holds the rest.

## Supporting Layers

Each appears when a need does.

**Skills**: conventions an agent loads by task and not in every session, as
[Agent skills](https://agentskills.io/). A published skill lives in a public
repo, and can have a lore entry for its planning context.

**Writing** (`writing/`): philosophy, vision, and frameworks that span the
projects. "How the auth system works" is lore; "why autonomy matters for
software design" is writing. Lore doesn't depend on writing for
implementation context.

**Glossary** (`GLOSSARY.md`): shared definitions for the grimoire's named
patterns and domain terms. Start one only when a term keeps needing
re-explanation.

**Memory** (`memory/`): an agent harness keeps working memory (facts plus an
index) in a machine-local, unversioned store. Mirroring it into
`memory/{repo}/` makes it durable and lets it move between machines. Memory
is raw accumulation one step before lore: a lead, not authority. Keep it
flat, one fact per file under an index, and graduate finished work into lore
instead of archiving it in memory. Two rules hold for anyone working with a
mirror: **delete in the mirror**, since the harness's store is a cache and a
deletion made only there doesn't stick, and **every fact needs its index
line**, since a file the index doesn't point to is durable and unreachable.

**Self-observation**: lore and indexes make claims about the repos, so code
checks them against the repos. Two read verbs, split by what they do with a
finding:

- **Scrying** can gate: a failing gate-tier scry makes the combined run exit
  non-zero. A cross-repo policy check is a scry when a hit should block.
  Tiers help: _gate_ (must pass, so any red is actionable) and _watch_
  (informational, reported without blocking).
- **Surveying** never gates: read-only observation across repos, written out
  as structured findings (JSON plus a markdown view generated from it) to
  triage at discretion. Each run overwrites the last and the output isn't
  committed. Nothing blocks on a survey, so it can be broad and tolerate
  false positives, which makes its rows leads to check.

Both are **deterministic code, not model calls**: fast, offline, repeatable,
which is what lets a scry gate. Agents do the authoring that needs taste, and
an invariant a machine can check becomes a check: where a rule depends on an
agent remembering to keep two things in sync, a gate stays red until they
are.

Read ./references/tooling.md before building or changing a check, a survey,
or the memory sync. It has the repo registry they take their scope from,
what each has to get right, and which checks to write first.

Both of those read. The verb that writes is **tending**, which curates docs.
Changing a repo's code is other work.

**Tending** (`tending/`): curation passes over the grimoire's docs, plus a
standing upkeep backlog and a history file with a line per finished pass. A
grimoire-wide pass stays conservative: it makes only clearly correct changes
and queues the rest for the operator. A focused pass over one subject reads
the whole scope first. That full read earns deeper autonomous rewriting, and
the session that did it writes, with subagents researching read-only. Either
way:

- research read-only first, and verify each change against the live repo,
  once its checkout is known to be current
- distill aggressively, amputate never: collapse finished detail to its
  conclusions, keep every open item and the reasoning it references, and
  move durable reasoning to its home before deleting a doc
- the subject repo's own docs are in scope too, under that repo's rules; its
  changelog and version entries stay the operator's
- check inbound links and deep-linked headings before deleting or renaming,
  and keep the indexes in step
- watch for the most common staleness: "in progress" framing on work that has
  since landed

Open items go to the backlog as they're found. A pass summary is disposable;
the edited docs and a one-line history entry are what last.

## Work Loop

1. **Start**: read the repo's own `CLAUDE.md`. For substantial or cross-repo
   work, also read `lore/{project}/` (`CLAUDE.md` for context, `TODO.md` for
   active work) and the quest index for goals touching the project.
2. **Validate**: run the repo's gate until it is green, and read its exit
   code, not a filtered view of its output.
3. **Finish**: update what the change made stale. That is the repo's own
   docs, the lore `TODO.md` (and `CLAUDE.md` for new decisions or changed
   relationships), and the quest's tasks and status. Ask whether anything
   should graduate, into repo docs or out of lore.
4. **Land**: commit only after review; until then the work stays unstaged.
   Don't push by default: commit, stop, and say what is unpushed. Push when
   the operator asks, or when the work needs CI's result. Version bumps,
   publishing, and deploys stay the operator's.
5. **Review after landing**: review before the commit gates what lands, and
   landed commits are reviewed too, by agents when asked and by the
   operator. Findings come back as new work: a follow-up commit, or an item
   in lore.

**On a public repo a push publishes at once**, and a scan of the public
surface runs after the fact. So the membrane and keeping secrets out hold at
commit time: read the diff before committing.

**The grimoire commits differently.** Commit lore as it is written, with no
review; messy commits are fine. Sessions share its checkout and each leaves
its own lore uncommitted, so stage by path and never everything. Its history
is forward-only: a commit that captured the wrong thing gets a new commit,
not a rewrite.

**Asking**: ask the operator when the answer is theirs to give and would
change what you do: taste and priorities (names, public shapes, scope),
anything hard to reverse, a landed decision the work now argues against, and
a surprise (a premise fails, scope outgrows the brief: stop the affected
work and report). Don't ask what code, lore, or the machine can answer:
pick the conventional default for mechanics, and act on a call that is firm
or cheap to undo, saying so. Where a decision lacks context, name the
research that would settle it, and do it first if it is cheap. Start at the
right altitude (should this change at all?) and include the
real alternatives: the fuller fix, leaving it alone, a reframing. Give each
option its reason, its tradeoff, and how strongly you lean toward it,
instead of marking one as recommended. An answer that is standing context
goes into memory or lore, so it isn't asked again.

## Arcs

A quest is a goal; an **arc** is its open job: a long-running, gate-driven
implementation effort across many sessions. A quest has at most one arc,
written as its `Arc` field while the job is open, so an arc is never a second
source of truth. Opening one writes the field and sets the status to
`active`; closing it removes the field and sets the status to what is true.

- **One arc ↔ one checkout ↔ at most one live session.** The checkout is
  the repo's main checkout by default, and a worktree or branch only when
  the operator chooses one. Arcs that share a checkout share its one live
  session, unless the operator says otherwise. Single-threaded by
  convention, no locks; the operator owns isolation, so a session unsure
  whether another is live asks.
- **The checkout stays public-repo clean**: no grimoire references and no
  arc narration in the implementation repo. What only the arc needs
  (gates known to be red, deviations from the method) lives in the quest's doc.
- **Lore is the arc's memory.** The quest's doc holds the resume state (its
  Status section), the ladder, the ledger, and the landed log. Sessions
  update it as they go.
- **The board is derived.** The open arcs are the quests that carry an `Arc`
  field, so no list of them is kept by hand.

Worktrees are opt-in isolation, for an arc or for small parallel work
without the arc apparatus.

### The method

Read ./references/arc-method.md before opening, picking up, or closing an
arc, and when the operator asks for the method on a task that has no quest:
it also runs on nothing durable, with no quest and no doc, when a task wants
the loop and not the record. The reference has the steps and the rules in
full. In summary, where a **slice** is the unit of work that lands as one
commit, and a quest's **ladder** is its ordered **rungs**, each landing as
one or more slices:

- **The session orchestrates.** It delegates code edits to writer
  subagents, one writer alive at a time unless the work definitely cannot
  overlap, keeps lore current between them, and owns every question to the
  operator. Reviewers and researchers are read-only.
- **The review loop.** A review follows every writer pass until a round
  surfaces no real finding in the slice's scope, or only findings whose
  exact fixes change no behavior. A finding outside the scope is logged as
  tracked work, never dropped.
- **One reviewed commit per slice.** The work stays unstaged through its
  review rounds, each of which runs the arc's pinned gates, and the
  orchestrator commits it once review closes the slice.
- **Forks go to the operator early and in batches**: what is public or hard
  to reverse is asked before a slice waits on it.
- **Every stop ends on a question to the operator**, asked after the stop's
  bookkeeping, unless the operator has said to end the session or asked for
  an autonomous one. The question is how the operator learns that the arc
  stopped.
- **An autonomous session asks only at the start**, when the operator wants a
  long run without questions. It works in whatever order makes sense, saves
  what it can't answer for a later session, runs until nothing is left that
  it may do, and ends on a report.

## Health

Dense, quality information over volume: agents load a grimoire's context and
index docs constantly, and noise wastes context and degrades judgment.

- **Distill.** Lore grows, and a burst of exploration can live as a noisy
  TODO doc. The ongoing work is distilling what's learned and removing
  what's resolved or superseded. Process notes (dates, PR numbers, what
  changed when) belong in detail docs (lore, quests, history files), never
  in always-loaded or index docs, which carry current state plus pointers.
  A repo's own docs take none: they say what is, not how it got there.
- **No incidental numbers.** Counts and similar texture ("the 12 events",
  "340 tests passing") go stale the moment the thing counted changes, so
  describe it instead. Keep a number only when it's load-bearing (a version,
  a limit, a threshold, a measured result a decision rests on) or lives
  somewhere timestamped or regenerated (commits, history entries, survey
  output).
- **Revive or delete stalled content.** Content that never graduates is the
  quieter problem: references to docs never written, TODOs untouched for
  months, entries that stopped tracking their repo. It isn't wrong, it's
  inert, and it still costs context. An open item leaves by a decision
  (done, dropped, or moved), never by a pass's silence.
- **Living and approximate.** Maintained, not correct: a grimoire tries to
  capture more of a body of work than any doc set can represent faithfully.
  Treat it as context, and when current state matters, read the repo.
- **Mark what is built.** A doc says which of its statements describe what
  is built, which describe a design that is not built, and which are
  speculation. Where a part still needs design, it says so instead of
  guessing: an unbuilt design read as built is acted on as a fact. A
  recorded decision says who made it, the operator's ruling or a session's
  own call, so a later reader knows which decisions are settled.
- **Rewrite, don't just prune.** The hard staleness is conceptual: content
  written under an understanding that has since shifted, like a decision
  whose tradeoffs no longer apply or a TODO assuming yesterday's
  architecture. Age isn't staleness, and timestamps won't catch drift. Each
  time you read a lore doc, ask whether its model still holds; delete what's
  dead, rewrite what's drifted.
- **Leads, not facts.** Survey rows, review findings and their severity
  grades, ledger entries, memory, even your own briefs carry confident wrong
  claims that read exactly like the right ones. Re-derive a claim before
  acting on it, and ask agents to verify before complying: a writer who
  declines to restate a clause it cannot verify is doing the job. "Nothing
  uses this" is unverified until the callers are traced out into every
  consuming repo. False claims cluster, so fix the paragraph, not just the
  flagged sentence. A correction needs the same depth as the refutation:
  knowing X is false says nothing about the nearest plausible Y, so distrust
  every "all", "only", "never", and "exactly" in your own replacement text
  and search for what each forbids.
- **Indexes list everything.** The lore index, the quest index, and each
  entry's file index leave nothing out, so sprawl is visible and pressures
  the grimoire to stay lean. A dead-link check catches a row whose file is
  gone; a file no index lists needs a check of its own.

## Key Concepts

**Taste**: a grimoire records which patterns are valued, which tradeoffs are
preferred, and what good looks like, none of which can be read out of code.
It lets agents apply judgment where a rule doesn't reach.

**Membrane**: a grimoire spanning private and public work is one-way: it sees
every repo, and nothing public references its contents or its existence.
Deterministic checks scan the public surface and gate on a hit. The threat is
accident, not attack: an agent's helpful cross-reference, an autocompleted
path, a docs sweep too broad. The one sanctioned crossing is distillation:
content generalizes until the personal is gone (this skill is an example).
Keeping the grimoire inert (no runtime, no service, nothing listening) is
what lets it safely hold the union of a person's work.

**Agent-agnostic substrate**: the interface to lore and quests is "can you
read a filesystem": markdown plus git, no protocol. Names may be
tool-flavored (`CLAUDE.md`, with `AGENTS.md` linked to it for a harness that
reads the other name); the substrate isn't. Compose with filesystem and git
semantics (links, reference paths, sync scripts, sibling checkouts), not a
serving layer, so every link and path is a claim the checks can validate.

**What leans on the harness**: a context file loaded from a parent directory
(the workspace file), skills loaded by task, subagents (the arc method), a
memory store with hooks at a session's start and end (the memory mirror),
and a notice to the person when a session asks a question (an arc's closing
question). Without one of these, that part needs another route.
