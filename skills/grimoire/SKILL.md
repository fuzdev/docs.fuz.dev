---
name: grimoire
description: Navigate and maintain a grimoire — a markdown meta-repo that coordinates work across sibling repos through lore (per-repo planning context), quests (tracked goals), and arcs (a quest's open job, run across many sessions). Use when orienting across repos, reading or updating planning docs, creating lore entries or quests, choosing between a lore TODO and a quest, opening or picking up an arc, pruning stale lore, running a tending pass, adding self-observation checks, or applying grimoire conventions.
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

**Patterns, not a spec**: these are patterns a personal grimoire has proved
out in practice. Adopt what fits, rename or drop what doesn't, invent what's
missing. Conventions sharpen through use: practice exposes a gap, a mistake
reveals it, the fix becomes guidance, and existing docs converge on it.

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
  the grimoire.
- **The grimoire** holds planning, design, and cross-repo strategy.

**Lifecycle**: raw agent memory distills into lore, lore feeds quests and
implementation, and settled understanding graduates into each repo's own
docs and published docs. **Graduation** moves content and does not copy it:
the text that graduated is deleted from the earlier stage, which keeps what
the later one doesn't carry.

**Starting one**: create the repo beside the others, write the workspace
file's project map, give the grimoire a `CLAUDE.md` that says what it is,
and add `lore/{project}/TODO.md` for the project in hand. Everything below is
added when a need shows up and not before: a second lore file, a quest when a
goal outlives a session, a check when a claim keeps drifting.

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

`lore/CLAUDE.md` indexes every entry. A repo with little planning context
needs no entry, and a reference checkout (a spec fork, a comparison
codebase) never gets one.

**Lore and repo docs** work as a pair. A repo's own `docs/` is the settled
layer: short reference pages that say what is (the mechanism, the commands,
the rules, how to read the output). Lore has wider scope and more noise:
reasoning at length, dated decisions, explorations, open questions,
measurement logs. What settles graduates into the repo's docs, and lore
keeps the reasoning and history.

**Growth**: start with `TODO.md` alone. Add `CLAUDE.md` when context or
decisions accumulate. Most active entries settle on the pair, `CLAUDE.md` for
understanding and `TODO.md` for action. Split out a `TODO_{topic}.md` when a
topic outgrows its section, and add `DECISIONS.md`, design files, or subdirs
as the subject demands. Don't build structure speculatively.

**Lore CLAUDE.md** has a predictable shape, every part optional: a title and
a one-line summary, a line with the repo's path and a freeform status
(active, design, dormant), and a paragraph on the subject's role among the
other projects. Then `## Decisions` (why, not what), `## Lore Docs` (a table
of every file in the entry with a one-line purpose), and `## See Also`
(related lore, quests, upstream and downstream projects).

It never holds build commands, file structure, or API surface (the repo's
`CLAUDE.md`), nor progress and metrics that go stale (`TODO.md`). A file
reference meant to be followed is a bare `./` or `../` path, which asserts
that it resolves, so a check can hold it; backtick a path that only
illustrates. The fuz-stack skill's path-reference conventions have the rest.

**TODO.md** is forward-looking: tasks and design exploration at any level of
progress or speculation. The `TODO_` prefix marks active thinking about the
future, not strictly a task list. Common sections, all optional: `## Status`
(where the work stands, for the next session), `## Active` / `## Planned`
(checkboxes), `## Deferred`, `## Shipped` (brief, dated).

- `- [ ] **Title** — description`; done: `- [x] **Title** — (date) what was done`
- Sub-bullets for decision branches and design considerations
- Quest-linked: `- [ ] Item ([quest](../../quests/quest-name.md))`

**Splitting**: move a topic into `TODO_{topic}.md` (`TODO_auth.md`,
`TODO_release.md`) when it is a separate domain, has grown into a design
exploration with its own narrative, or serves a different reader (an
investigation, a release checklist). Split files are self-contained, each
shaped to its content. The main `TODO.md` keeps the general items and links
the split files; in a heavily split entry it becomes mostly a routing index.

**DECISIONS.md** is created lazily, once an inline `## Decisions` section
outgrows a few entries. An entry is a dated heading
(`### Chose X over Y (date)`) over brief reasoning: what made X better and
what was wrong with Y, naming the rejected option only when it isn't obvious.
Decisions are scaffolding, not records: delete one when the reasoning is
obvious from the code or it has become just how things are.

**No handoff files or session prompts in lore.** Lore keeps the state a next
session resumes from (a `## Status` section), not a prompt to paste. A
handoff message goes to the operator in the session.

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

`Status` is required, and so is `Quest` on a quest outside `quests/`; declare
the other fields when they say something. Where a check reads a field (a
dependency graph over `Depends` and `Blocks`), keep it to ids or links: prose
in a parsed field is skipped silently, which hides the intent. The body has
`## Goal` (what success looks like), `## Status` (the resume state, once the
quest has had a job: a fresh session needs nothing else to continue),
`## Tasks` (checkboxes, or a ladder of rungs), and `## Notes` (decision log,
observations, blockers).

**Where a quest lives**: a cross-repo quest is `quests/{slug}.md`; a group
gets a short prefix dir with a `CLAUDE.md` overview and numbered files
`{prefix}/{prefix}-{n}_{slug}.md`. A quest in one repo lives with that repo's
lore (`lore/{project}/TODO_{topic}.md`) and declares its id with the `Quest`
field. `quests/CLAUDE.md` holds the conventions and the index, which is the
only discovery mechanism: every quest is listed there, wherever its doc
lives, and a check can hold the index to the files. An index row is a
pointer. The quest's state stays in its fields.

**Status**: `open` is a quest with no job on it, and one with a Status section
is parked and can resume. `active` carries an `Arc`, its open job (see Arcs).
`checkpoint` is a quest stopped on something only the operator can do (a
manual check, a deploy, a pick among options, a ruling), and the note says
what. `blocked` waits on a dependency or on something outside the work.

**Done**: synthesize what was learned into lore. Update how the lore models
the domain; don't just append a summary. Add a short `quests/HISTORY.md` entry
(repos, what was done, key choices), delete the quest file, and fix
cross-references and the index. Repo-local leftovers stay in lore TODOs, since
they were never copied into the quest; git holds the rest.

## Supporting Layers

Each appears when a need does.

**Skills** (`skills/`): conventions an agent loads by task and not in every
session, as [Agent skills](https://agentskills.io/): a `SKILL.md` with YAML
frontmatter plus optional `references/`, `scripts/`, and `assets/`
([spec](https://github.com/anthropics/skills)). A published skill lives in a
public repo, which is the proved-out case, and a private one in the grimoire.
Either can have a lore entry for planning context.

**Writing** (`writing/`): philosophy, vision, and frameworks that span the
projects. "How the auth system works" is lore; "why autonomy matters for
software design" is writing. Writing may link lore; lore doesn't depend on
writing for implementation context.

**Glossary** (`GLOSSARY.md`): shared definitions for the grimoire's named
patterns and domain terms, so people and agents read the same meaning. Start
one only when a term keeps needing re-explanation.

**Memory** (`memory/`): an agent harness keeps working memory (facts plus an
index) in a machine-local, unversioned store. Mirroring it into
`memory/{repo}/` makes it durable and lets it move between machines. Memory
is raw accumulation one step before lore: a lead, not authority. Keep it
flat, one fact per file under an index, and graduate finished work into lore
instead of archiving it in memory. What a sync between store and mirror has
to get right:

- **It runs on its own**: capture when a session ends, restore when one
  starts. It never commits, so committing the mirror stays a deliberate
  act.
- **The mirrored set comes from the repo registry** (under
  Self-observation), so no list is kept by hand, and memory found outside
  the set (a renamed repo, a worktree) is reported, not skipped.
- **Content decides direction**: each side's hash against the hash the two
  last shared, not timestamps. Both sides changed is a conflict the sync
  leaves untouched.
- **Delete in the mirror.** The mirror is the durable copy and the
  harness's store is a cache: a memory deleted only from the store comes
  back on the next sync, or, when its index line went with it, is reported
  as an orphan and stays in the mirror. Either way the deletion doesn't
  stick.
- **Every fact needs its index line.** A file the index doesn't point to is
  durable and unreachable, so the sync names it.
- **Memory stays out of the self-observation checks**, beyond checking each
  index against its files. It names private work freely and isn't prose to
  lint.

**Self-observation**: lore and indexes make claims about the repos, so code
checks them against the repos. Two read verbs, split by what they do with a
finding:

- **Scrying** can gate: a failing gate-tier scry blocks the run. A
  cross-repo policy check is a scry when a hit should block. Tiers help: _gate_ (must pass, so
  any red is actionable) and _watch_ (informational, reported without
  blocking).
- **Surveying** never gates: read-only observation across repos, written out
  as structured findings (JSON plus a markdown view generated from it) to
  triage at discretion. Each run overwrites the last and the output isn't
  committed, so the latest run is the only truth. Nothing blocks on a
  survey, so it can be broad and tolerate false positives.

Both are **deterministic code, not model calls**: fast, offline, repeatable,
which is what lets a scry gate. Agents do the authoring that needs taste, and
an invariant a machine can check becomes a check: where a rule depends on an
agent remembering to keep two things in sync, a gate stays red until they
are. Checks to write first, each for a claim that otherwise drifts unseen:
links and paths in the grimoire resolve, the public repos name nothing
private (see Membrane), the quest index and dependency fields agree with the
files, and what lore says of a repo (paths, dependencies) matches the repo.

- **Scope comes from a declarative repo registry**: one file that lists the
  owned repos and the reference checkouts the work consults (spec forks,
  comparison codebases). The checks, the surveys, and the memory sync read
  it in place of lists of their own, and a check's opt-in or opt-out is a
  flag on the repo's entry, not a list inside the check. The registry is
  itself a claim the checks validate. Link it at the workspace root, so a
  tool in a public repo reads it without naming the grimoire.
- **Adding a repo touches several files together**: the registry, the lore
  index, the workspace file's map. Keep a checklist, and let the checks
  catch a missed step.
- **A check that can't read its subject fails.** A tool that didn't answer,
  output cut short, a repo that wouldn't list: none of these reads as clean
  or as empty.
- **Generate before you check.** Drift between a doc's list and its source is
  better removed by generating the doc from the source than detected by a
  check that breaks on every reword.

Of the write verbs, only **tending** belongs to the grimoire: it curates the
grimoire's own docs. Changing the repos is other work. **Converging** is
deterministic, registry-driven operation across repos (observe against
desired state, act only where safe by construction, report the rest), and
**sweeping** is agent-driven code change across repos, one session per repo
(still a design, not yet proved out). Deterministic or agentic, not scope, is
what separates the two.

**Tending** (`tending/`): curation passes over the grimoire's docs, plus a
standing upkeep backlog. A grimoire-wide pass stays conservative: it makes
only clearly correct changes and queues the rest for the operator. A focused
pass over one subject reads the whole scope first. That full read earns
deeper autonomous rewriting, and the session that did it writes, with
subagents researching read-only. Either way:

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
  session, unless the operator says otherwise. Single-threaded by convention, no locks; the operator owns
  isolation, so a session unsure whether another is live asks.
- **The checkout stays public-repo clean**: no grimoire references and no
  arc narration in the implementation repo. What only the arc needs
  (gates known to be red, deviations from the method) lives in the quest's doc.
- **Lore is the arc's memory.** The quest's doc holds the resume state (its
  Status section), the ladder of slices, the open items, and the landed log.
  Sessions update it as they go; a fresh session needs nothing else to
  continue.
- **The board is derived.** The open arcs are the quests that carry an `Arc`
  field, so no list of them is kept by hand.

Worktrees are opt-in isolation, for an arc or for small parallel work
without the arc apparatus.

### The method

Read ./references/arc-method.md before opening, picking up, or closing an
arc, and when the operator asks for the method on a task that has no quest.
It has the steps for each, and the rules below in full with the gates,
control cases, the handoff, and a session prompt. In summary, where a
**slice** is the unit of work that lands as one commit:

- **The session orchestrates.** It delegates code edits to writer
  subagents, keeps lore current between them, and owns every question to
  the operator. One writer is alive at a time unless the work definitely
  cannot overlap, and reviewers and researchers are read-only.
- **The review loop.** A writer implements a slice, a read-only reviewer
  reports findings, the orchestrator weighs them, and a review follows
  every writer pass until a round surfaces no real finding in the slice's
  scope. A finding outside it is logged as tracked work, never dropped. The
  reference has the stopping rule in full.
- **One reviewed commit per slice.** The work stays unstaged through its
  review rounds, each of which runs the arc's pinned gates, and the
  orchestrator commits it once review closes the slice.
- **Forks go to the operator early and in batches**: what is public or hard
  to reverse is asked before a slice waits on it.
- **Every stop ends on a question to the operator**, asked after the stop's
  bookkeeping, unless the operator has said to end the session. The
  question is how the operator learns that the arc stopped.

The method also runs on nothing durable, with no quest and no doc, when a
task wants the loop and not the record.

## Health

Dense, quality information over volume: agents load a grimoire's docs in
every session, and noise wastes context and degrades judgment.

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
  inert, and it still costs context.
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
  entry's file table leave nothing out, so sprawl is visible and pressures
  the grimoire to stay lean. A dead-link check catches a row whose file is
  gone.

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

**Agent-agnostic substrate**: the interface is "can you read a filesystem":
markdown plus git, no protocol. Names may be tool-flavored (`CLAUDE.md`); the
substrate isn't. Compose with filesystem and git semantics (links, reference
paths, sync scripts, sibling checkouts), not a serving layer, so every edge
is a claim the checks can validate.

**Private or shared**: what is proved out is one person's grimoire spanning
private and public repos. A team's grimoire is a design, not practice: the
expectation is that each participant keeps their own and negotiates
vocabulary at the boundary, since taste doesn't merge.
