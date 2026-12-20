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

**Lifecycle**: raw agent memory distills into lore, lore feeds quests and
implementation, and settled understanding graduates into each repo's own
docs and published docs. **Graduation** moves content and does not copy it:
the text that graduated is deleted from the earlier stage, which keeps what
the later one doesn't carry.

## Layout

```
workspace/
├── CLAUDE.md          # the workspace file, loaded in every session
├── {repo}/            # each repo, with its own CLAUDE.md and docs
└── grimoire/
    ├── CLAUDE.md      # what this grimoire is, and a table of where things are
    ├── lore/          # CLAUDE.md indexes the entries; {subject}/ holds one
    ├── quests/        # CLAUDE.md is the index and the format; HISTORY.md
    ├── memory/        # mirrored agent memory, per repo
    ├── tending/       # the upkeep backlog and its history
    └── ...            # the repo registry and the checks that read it
```

Docs come in layers, and a fact lives in one of them:

- **The workspace file** is loaded in every session: a map of the projects
  with a line each, the rules that hold in every repo (when to ask, how work
  lands, what stays the operator's), and pointers into the grimoire. The
  **operator** is the person the sessions work for.
- **Each repo's own docs** hold implementation context: commands, structure,
  API. They are that repo's content, so in a public repo they never mention
  the grimoire.
- **The grimoire** holds planning, design, and cross-repo strategy.

**Starting one**: create the repo beside the others, write the workspace
file's project map, and add `lore/{project}/TODO.md` for the project in
hand. Everything below is added when a need shows up and not before: a second
lore file, a quest when a goal outlives a session, a check when a claim keeps
drifting.

## Core

### Lore (`lore/{subject}/`)

The grimoire's projection of a subject: usually a sibling repo, but also an
org, a skill, or a long-term vision. It holds the planning context that
doesn't belong in the implementation: the subject's role among the others,
decisions and their reasoning, cross-repo relationships, what's next. The
test is whether lore adds something the repo doesn't say. Restating the repo
verbatim is a liability, because the copy drifts; a distilled summary that
lore's own reasoning needs can stay.

`lore/CLAUDE.md` indexes every entry. A repo with little planning context
needs no entry, and a reference checkout (a spec fork, a comparison
codebase) never gets one.

**Lore and repo docs** work as a pair. A repo's own `docs/` is the settled
layer: short reference pages that say what is (the mechanism, the commands,
the rules, how to read the output). Lore has wider scope and more noise:
reasoning at length, dated decisions, explorations, open questions,
measurement logs. As understanding settles it graduates from lore into the
repo's docs, and lore keeps the reasoning and history. Repo docs are
public-repo content, so they never point back into the grimoire.

**Growth**: start with `TODO.md` alone. Add `CLAUDE.md` when context or
decisions accumulate. Most active entries settle on the pair, `CLAUDE.md` for
understanding and `TODO.md` for action. Split out a `TODO_{topic}.md` when a
topic outgrows its section, and add `DECISIONS.md`, design files, or subdirs
as the subject demands. Don't build structure speculatively.

**Lore CLAUDE.md** has a predictable shape; every section is optional:

```md
# project_name

> One-line summary.

**Repo**: ../project_name | **Status**: freeform (active, design, dormant, …)

Role among the other projects, why it matters, key relationships.

## Decisions

Why, not what. Delete when obvious from code.

## Lore Docs

Table of every file in this entry with a one-line purpose.

## See Also

Related lore, quests, upstream/downstream projects.
```

It never holds build commands, file structure, or API surface (the repo's
`CLAUDE.md`), nor metrics and status that go stale (`TODO.md`). A file
reference meant to be followed is a bare path (`./path`, `../path`, or a
path from the grimoire root, preferred over a deep `../../` chain), which
asserts that it resolves; see the fuz-stack skill's path-reference
conventions.

**TODO.md** is forward-looking: tasks and design exploration at any level of
progress or speculation. The `TODO_` prefix marks active thinking about the
future, not strictly a task list. Common sections, all optional:
`## Active` / `## Planned` (checkboxes), `## Deferred`, `## Shipped` (brief,
dated), `## Active Docs` (links to split files).

- `- [ ] **Title** — description`; done: `- [x] **Title** — (date) what was done`
- Sub-bullets for decision branches and design considerations
- Quest-linked: `- [ ] Item ([quest](../../quests/quest-name.md))`

**Splitting**: move a topic into `TODO_{topic}.md` (`TODO_auth.md`,
`TODO_release.md`) when it is a separate domain, has grown into a design
exploration with its own narrative, or serves a different reader (an
investigation, a release checklist). The prefix marks the kind of doc and the
rest reads as a name. Split files are self-contained, each shaped to its
content. The main `TODO.md` keeps general items plus an `## Active Docs`
table; in a heavily split entry it becomes mostly a routing index.

**DECISIONS.md** is created lazily, once an inline `## Decisions` section
outgrows a few entries:

```md
### Chose X over Y (date)

Brief reasoning. What made X better, what was wrong with Y.
```

Name the rejected option only when non-obvious. Decisions are scaffolding,
not records: delete one when the reasoning is obvious from the code or it has
become just how things are.

**No handoff files or session prompts in lore.** Lore keeps the state a next
session resumes from (a `## Status` section), not a prompt to paste. A
handoff message goes to the operator in the session.

### Quests (`quests/`)

Tracked goals with a lifecycle. A quest is any goal worth carrying across
sessions, in one repo or many; a repo's standing list of work items stays in
its lore TODO.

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

## Goal

What success looks like.

## Status

The resume state, once the quest has had a job.

## Tasks

- [ ] Concrete work items as checkboxes, or a ladder of rungs

## Notes

Decision log, observations, blockers.
```

`Status` is required, and so is `Quest` on a quest outside `quests/`; declare
the other fields when they say something. Where a check reads a field (a
dependency graph over `Depends` and `Blocks`), keep it to ids or links: prose
in a parsed field is skipped silently, which hides the intent.

**Where a quest lives**: a cross-repo quest is `quests/{slug}.md`; a group
gets a short prefix dir with a `CLAUDE.md` overview and numbered files
`{prefix}/{prefix}-{n}_{slug}.md`. A quest in one repo lives with that repo's
lore (`lore/{project}/TODO_{topic}.md`) and declares its id with the `Quest`
field. `quests/CLAUDE.md` holds the conventions and the index, which is the
only discovery mechanism: every quest is listed there, wherever its doc
lives, and a check can hold the index to the files. An index row is a
pointer. The quest's state stays in its frontmatter.

**Status**: `open` is a quest with no job on it, and one with a Status section
is parked and can resume. `active` carries an `Arc`. `checkpoint` is a quest
stopped on something only the operator can do (a manual check, a deploy, a
pick among options, a ruling), and the note says what. `blocked` waits on a
dependency; a quest that stays blocked is stalled content, so update its
dependencies, split it, or close it.

**Quests vs lore TODOs**: a quest is one goal with an end; a lore TODO is a
repo's standing list, or a topic's backlog or design notes. They link and
never duplicate: a lore item links its quest, a quest links lore for design
context. A TODO item that grows into a goal of its own becomes a quest, and
the item becomes a link to it.

**Done**: synthesize what was learned into lore. Update how the lore models
the domain; don't just append a summary. Add a short `quests/HISTORY.md` entry
(repos, what was done, key choices), delete the quest file, and fix
cross-references and the index. Repo-local leftovers stay in lore TODOs, since
they were never copied into the quest; git holds the rest.

An **arc** is a quest's open job, written as its `Arc` field; the method for
running one is under Arcs, below.

## Supporting Layers

Each appears when a need does.

**Skills** (`skills/`): [Agent skills](https://agentskills.io/), each a
`SKILL.md` with YAML frontmatter plus optional `references/`, `scripts/`, and
`assets/` ([spec](https://github.com/anthropics/skills)). They live in the
grimoire or a dedicated docs repo, and can have a lore entry for planning
context.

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
instead of archiving it in memory.

- **Sync with a tool, not by hand**: capture when a session ends and restore
  when one starts. The tool never commits.
- **Derive the mirrored set from the repo registry**, so no list is kept by
  hand, and report memory found outside that set instead of skipping it.
- **Decide direction by content**: compare each side's hash with the hash the
  two last shared, not timestamps. Both sides changed is a conflict the tool
  leaves untouched.
- **The mirror is the durable truth and the harness's store is a cache.**
  Delete or correct a wrong memory in the mirror; changed only in the store,
  it is restored by the next sync.
- **Every fact needs its index line.** A file the index doesn't point to is
  durable and unreachable, so the sync names it.
- **Keep memory out of the self-observation checks**, beyond checking each
  index against its files. Memory names private work freely and isn't prose
  to lint.

**Self-observation**: lore and indexes make claims about the repos, so code
checks them against the repos. Two read verbs, split by what they do with a
finding:

- **Scrying** gates: a failing scry blocks the run. Tiers help: _gate_ (must
  pass, so any red is actionable), _watch_ (informational trends), _audit_
  (heavy, opt-in). A cross-repo policy check is a scry when a hit should
  block.
- **Surveying** never gates: read-only observation across repos, written out
  as structured findings (JSON plus a markdown view generated from it) to
  triage at discretion. Each run overwrites the last and the output isn't
  committed, so the latest run is the only truth. Nothing blocks on a
  survey, so it can be broad and tolerate false positives.

Both are **deterministic code, not model calls**: fast, offline, repeatable,
which is what lets a scry gate. Agents do the authoring that needs taste, and
an invariant a machine can check becomes a check. That is how "an agent
should remember to keep these in sync" turns into "the gate stays red until
they are". Checks worth having early: links and paths in the grimoire
resolve, the public repos name nothing private (see Membrane), the quest
index and dependency fields agree with the files, and what lore says of a
repo (paths, dependencies) matches the repo.

- **Scope comes from a declarative repo registry** the checks read and don't
  hardcode: the owned repos plus the reference checkouts the work consults
  (spec forks, comparison codebases), with each check's opt-in or opt-out as
  a flag on the repo's entry, not a list inside the check. The registry is
  itself a claim the checks validate.
- **A check that can't read its subject fails.** A tool that didn't answer,
  output cut short, a repo that wouldn't list: none of these reads as clean
  or as empty.
- **Generate before you check.** Drift between a doc's list and its source is
  better removed by generating the doc from the source than detected by a
  check that breaks on every reword.

The write verbs mirror them: **tending** curates the grimoire's own docs;
**converging** is deterministic, registry-driven operation across repos
(observe against desired state, act only where safe by construction, report
the rest); **sweeping** is agent-driven code change across repos, one session
per repo (still a design, not yet proved out). Deterministic or agentic, not
scope, is what separates converging from sweeping.

**Tending** (`tending/`): curation passes over the grimoire's docs, plus a
standing upkeep backlog. A grimoire-wide pass stays conservative: it makes
only clearly correct changes and queues the rest for the operator. A focused
pass over one subject reads the whole scope first, and that full read earns
deeper autonomous rewriting. Either way:

- research read-only first, and verify each change against the live repo
- distill aggressively, amputate never: collapse finished detail to its
  conclusions, but keep every open item and the reasoning it references
- the subject repo's own docs are in scope too, under that repo's rules; its
  changelog and version entries stay the operator's
- check inbound links and deep-linked headings before deleting or renaming
- watch for the most common staleness: "in progress" framing on work that has
  since landed

Open items go to the backlog as they're found. A pass summary is disposable;
the edited docs and a one-line history entry are what last.

## Work Loop

1. **Start**: read `lore/{project}/` (`CLAUDE.md` for context, `TODO.md` for
   active work), the quest index for goals touching the project, and the
   repo's own `CLAUDE.md`.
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
change what you do: taste and priorities (names, public shapes, scope, what
to build next), anything hard to reverse, a landed decision the work now
argues against (surface it; neither follow nor deviate silently), and a
surprise (a premise fails, scope outgrows the brief, a finding contradicts
lore: stop the affected work and report). Don't ask what code, lore, or the
machine can answer. Give each option your reason, its tradeoff, and how
strongly you lean toward it, instead of marking one as recommended. An
answer that is standing context goes into memory or lore, so it isn't asked
again.

## Arcs

A quest is a goal; an **arc** is its open job: a long-running, gate-driven
implementation effort across many sessions. A quest has at most one arc,
written as its `Arc` field while the job is open, so an arc is never a second
source of truth. The method below also runs on nothing durable, with no quest
and no doc, when a task wants the loop and not the record.

- **One arc ↔ one checkout ↔ at most one live session.** The checkout is
  the repo's main checkout by default, and a worktree or branch only when
  the operator chooses one. Arcs that share a checkout share its one live
  session. Single-threaded by convention, no locks; the operator owns
  isolation, so a session unsure whether another is live asks.
- **The checkout stays public-repo clean**: no grimoire references and no
  arc narration in the implementation repo. What only the arc needs
  (known-red gates, deviations from the method) lives in the quest's doc.
- **Lore is the arc's memory.** The quest's doc holds the resume state (its
  Status section), the ladder of slices, the open items, and the landed log.
  Sessions update it as they go; a fresh session needs nothing else to
  continue.
- **The board is derived.** The open arcs are the quests that carry an `Arc`
  field, so no list of them is kept by hand.

**Open** an arc by writing the quest's `Arc` field and setting its status to
`active`, creating the quest first if the goal has none. **Pick one up** by
reading the checkout's own docs, then the quest doc's Status section and the
subdocs it names for the slice at hand. **Close** it by removing the field
and setting the status to what is true: `open` when it is parked with a
resume state, `checkpoint` when it waits on the operator, `done` when the
goal is met.

Worktrees are opt-in isolation, for an arc or for small parallel work
without the arc apparatus.

### The method

These are defaults; the quest's doc records an arc's deviations. A **slice**
is the unit of work that lands as one commit.

- **The session orchestrates.** It delegates code edits to writer
  subagents, keeps lore current between them, and owns every question to
  the operator. It edits code itself only when the edit is fully known and
  mechanical and briefing a writer would cost more than making it, and it
  says so. One writer is alive at a time, unless the work definitely cannot
  overlap: disjoint files, normally separate checkouts, as when a mechanical
  migration with a complete spec runs one writer per consuming repo.
  Reviewers and researchers are read-only, and research can fan out in
  parallel.
- **The orchestrator may write instead.** When the slices are tightly
  coupled code the session already holds in context, the operator may have
  the session write while read-only reviewers judge each slice's saved diff.
  The review loop is unchanged; only the author moves.
- **The review loop.** A writer implements the slice, a read-only reviewer
  reports findings with their tradeoffs, the orchestrator weighs them, one
  writer applies what it accepts, and a review follows every writer pass. A
  reviewer looks at correctness first and adversarially (inputs beyond the
  fixtures, malformed input, input wrongly accepted), then the design, then
  whether the docs still match. The slice is not done until one of these
  holds:
  - **An empty round**: a review round surfaces no real finding.
  - **Every finding declined**: each is out of the slice's scope, already
    tracked, owed to other work, or refuted by the source, and each is
    _logged as tracked work_, never dropped. A finding that is real and in
    scope is not declinable, whatever severity its reviewer gave it.
  - **Exact fixes**: every finding comes with the exact change, confined to
    comments, docs, wording, or test-only code, with no change in behavior.
    The orchestrator applies them verbatim, reruns the gates, and records
    the slice as closed on exact fixes and not re-reviewed.
- **Any other applied change resets the loop**, the orchestrator's own
  direct edit included, and so does anything touching control flow,
  concurrency, auth, or a schema. A reviewer's proposed patch is a lead like
  a writer's work, so the gate rerun is not optional. Treat a clean first
  round with suspicion.
- **A fix round is reviewed as a delta.** Snapshot the reviewed state before
  the fix writer starts; the next round reviews what moved against it, in
  the context of the whole.
- **One reviewed commit per slice.** The work stays unstaged through its
  review rounds and is committed once review closes it. Writers never stage
  or commit; the orchestrator does. A writer may take several related slices
  in one pass when each still lands as its own commit: it leaves a patch per
  part and the orchestrator commits from the patches, so an intermediate
  commit is never a guess. Review continues after the commit (see Work
  Loop).
- **Gates.** Every slice and every review round runs the arc's pinned gates,
  and baselines only move forward. A gate measures the tip of the tree: an
  intermediate commit is checked only by building its tree in isolation. A
  skip that reports success is a gate that has stopped gating, so a capped
  or partial run fails or says so. A test of one part says nothing about the
  layers the app puts around it: one case through the assembled app pins the
  composition.
- **A check needs a control case.** Before trusting a test, a harness, or a
  gate, show that it can give the other answer: break the behavior on
  purpose (a mutant), in a copy and not the shared checkout, and watch the
  named test fail for the expected reason. A mutant that didn't build, a run
  that died at startup, and a failure for some other reason are no evidence.
- **Observables.** For a cleanup or refactor slice the reviewer's first
  question is whether it moved an observable (a status code, a wire body, a
  stored shape, an exit code, a printed string) and whether anyone noticed.
  A change that moves one is a fix or a feature with a test of its own,
  never a refactor. If a test pins the current shape, someone chose it: read
  why first.
- **Discipline.** Where a reference implementation or a spec exists, probe
  it before implementing, and treat a disagreement with it as a bug, never a
  tolerance. Write the fixtures first. A slice's scope is a fence: when the
  work reaches past it, stop and surface it.
- **Reports and ledgers.** A subagent's report is its reply, and the
  orchestrator saves it where the next reviewer can read it. A declined
  finding is logged by where the work lands (a later slice, another
  project's lore with a one-line pointer), not by the round that found it.
- **Forks go to the operator early and in batches.** Check the plan's leads
  first, then ask every decision that checking turned up in one batch, so
  the operator answers while agents work and no slice waits on a question.
  A fork is what is public or hard to reverse: a public name, a printed
  text, a flag, a dependency, a CI change, a design's shape, a release. A
  call that moves no public surface and is cheap to undo is the session's:
  make it and list it in the session's report.
- **Every stop ends on a question.** When the session would otherwise go
  idle (the target reached, the ladder exhausted, a handoff, context running
  out), its last act is a question to the operator: stopping here first,
  then the continuations that fit the state, each with its lean. The
  question is how the operator learns that the arc stopped. Ask it after the
  stop's bookkeeping (lore committed, reviewed commits landed, the handoff
  written), so that answering "stop" costs nothing. When the operator has
  said to end the session, do the bookkeeping and close plainly, with no
  question.
- **Hand off through lore.** On a scope-fence hit, a gate failure the review
  rounds can't close, or context running out: write the precise state,
  findings verbatim, the next action, and what sits unstaged into the
  quest's doc, commit the lore, and stop on the question. Unreviewed work
  stays unstaged for the next session.

A session prompt, filled from the quest's doc:

```
Pick up the {arc} arc: work through {target} in {checkout}.
You orchestrate: delegate code edits, keep lore current, own every question.

SETUP: read the checkout's docs and {quest doc} (its Status is the resume state).
LADDER: {the slices in order, each with its scope and any decided design points}
GATES (every slice and review round): {commands, pinned baselines, known-red exceptions}
CHECKPOINTS: ask only at {named forks} and at every stop. Hand off on a
  scope-fence hit, a gate failure review can't close, or context running out.
CLOSE: full gates, lore updated, then the closing question.
```

## Health

Dense, quality information over volume. Agents read this every session, and
noise wastes context and degrades judgment.

- **Distill.** Lore is the richest layer, accumulating settled
  understanding; creative bursts can live as noisy TODO docs. The ongoing
  work is distilling what's learned and removing what's resolved or
  superseded. Process notes (dates, PR numbers, what changed when) belong in
  detail docs (lore, quests, history files), never in always-loaded or index
  docs, which carry current state plus pointers. A repo's own docs take none:
  they say what is, not how it got there.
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
  When current state matters, read the repo. Past a threshold, stale context
  is worse than none.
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
preferred, and what good looks like. None of that can be read out of code.
It is what makes a grimoire its owner's, and it lets agents apply judgment
where a rule doesn't reach.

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
