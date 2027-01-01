var e={slug:`overview`,title:`Grimoire`,content:`# Grimoire

A grimoire is a private, markdown-only meta-repo that sits beside the repos
it coordinates and holds what they cannot: what was decided and why, what is
next, and what connects to what. Nothing in it deploys. Its \`CLAUDE.md\` files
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

\`\`\`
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
\`\`\`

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
file's project map, give the grimoire a \`CLAUDE.md\` that says what it is,
and add a lore entry for the project in hand. Everything below is added when
a need shows up and not before: a split-out lore file, a quest when a goal
will take more than one session, a check when a claim keeps drifting.

**Landing in one**: read the grimoire's \`CLAUDE.md\` first. It and the indexes
describe that grimoire, and they are the authority where they differ from
this skill. Then start from the Work Loop.

## Core

### Lore (\`lore/{subject}/\`)

The grimoire's planning context for one subject: usually a sibling repo, but
also an org, a skill, a concept with no repo yet, or a long-term vision. It
holds what doesn't belong in the implementation: the subject's role among
the others, decisions and their reasoning, cross-repo relationships, what's
next. The test is whether lore adds something the repo doesn't say. Restating
the repo verbatim is a liability, because the copy drifts; a distilled
summary that lore's own reasoning needs can stay.

\`lore/CLAUDE.md\` indexes every entry, a line each. A repo with little
planning context needs no entry, and a reference checkout (a spec fork, a
comparison codebase) never gets one.

**Lore and repo docs** work as a pair. A repo's own \`docs/\` is the settled
layer: short reference pages that say what is (the mechanism, the commands,
the rules, how to read the output). Lore has wider scope and more noise:
reasoning at length, dated decisions, explorations, open questions,
measurement logs. What settles graduates into the repo's docs, and lore
keeps the reasoning and history.

**Growth**: an entry for a repo usually starts as the pair, \`CLAUDE.md\` for
understanding and \`TODO.md\` for action; a seed with nothing decided can be a
\`TODO.md\` alone. Split out a \`TODO_{topic}.md\` when a topic outgrows its
section, and add the files below as the subject demands. Don't build
structure speculatively.

**Lore CLAUDE.md** has a predictable shape, every part optional: a title and
a one-line summary, a line with the repo's path and a freeform status
(active, design, dormant), and a paragraph on the subject's role among the
other projects. Then \`## Decisions\` (why, not what), \`## Lore Docs\` (a table
or list of every file and subdirectory in the entry with a one-line purpose;
an entry may keep that index in its \`TODO.md\` when \`CLAUDE.md\` says so), and
\`## See Also\` (related lore, quests, upstream and downstream projects).

It never holds build commands, file structure, or API surface (the repo's
\`CLAUDE.md\`), nor progress and metrics that go stale (\`TODO.md\`). A file
reference meant to be followed is a bare \`./\` or \`../\` path, which asserts
that it resolves, so a check can hold it; backtick a path that only
illustrates.

**TODO.md** is forward-looking: tasks and design exploration at any level of
progress or speculation. The \`TODO_\` prefix marks active thinking about the
future, not strictly a task list. Common sections, all optional: \`## Status\`
(where the work stands, for the next session), \`## Active\` / \`## Planned\`
(checkboxes), \`## Deferred\`, \`## Shipped\` (brief, dated). An item is
\`- [ ] **Title** — description\`, done as \`- [x]\` with a date and what was
done, and one that belongs to a quest links it.

**Splitting**: move a topic into \`TODO_{topic}.md\` (\`TODO_auth.md\`,
\`TODO_release.md\`) when it is a separate domain, has grown into a design
exploration with its own narrative, or serves a different reader (an
investigation, a release checklist). Split files are self-contained, each
shaped to its content.

**DECISIONS.md** is the entry's record of rulings: what was decided, why, and
who decided it, the operator's ruling or a session's own call. Create it once
an inline \`## Decisions\` section outgrows a few entries. An entry is dated
and states what holds now, naming the rejected option when it isn't obvious.
When a decision is reversed, fold the reversal into its entry with its date,
instead of stacking a new entry under it. An entry leaves when the code makes
its reason obvious, or when it has graduated into the repo's docs; until then
it stays, so the question isn't reopened blind.

**Other files an entry grows**, each when the need shows up: \`HISTORY.md\`
holds closed efforts, distilled, under dated headings. An archive file holds
text moved verbatim out of a live doc, its header naming that doc and saying
it is no resume point. An evidence directory holds the scripts and results
the entry's docs cite.

**No handoff files, session prompts, or session scratch in lore.** Lore keeps
the state a next session resumes from (a \`## Status\` section), not a prompt
to paste. A handoff message goes to the operator in the session. Subagent
briefs, reports, logs, and patches stay in a scratch directory outside the
grimoire, and lore gets the result: the number, the verdict, the command.
What a doc cites as evidence is the exception, kept in an evidence directory.

### Quests (\`quests/\`)

Tracked goals with a lifecycle. A quest is one goal with an end, worth
carrying across sessions, in one repo or many: a goal that takes more than
one session is a quest. A repo's standing list of work items is not one and
stays in its lore \`TODO.md\`, as do a topic's backlog and design notes. The
two link and never duplicate: a lore item links its quest, a quest links lore
for design context, and a TODO item that grows into a goal of its own becomes
a quest and leaves a link behind.

A quest is a markdown doc that opens with its fields:

\`\`\`md
- **Quest**: the quest's id, only on a quest that lives outside \`quests/\`
- **Status**: open | active | checkpoint | blocked | done, then an optional note
- **Arc**: the open job, \`repo @ branch\`, only while one is open
- **Repos**: which repos this touches
- **Depends**: quest IDs that must complete first
- **Blocks**: quest IDs waiting on this one
- **Urgency**: low | mid | high
- **Effort**: S | M | L
- **Uncertainty**: low | mid | high
- **Impact**: low | mid | high
\`\`\`

The \`Status\` field is required, and so is \`Quest\` on a quest outside
\`quests/\`. Declare the other fields when they say something: the four
estimates are optional, and a tool reports a missing one as missing, never as
a default. Where a check reads a field (a dependency graph over \`Depends\` and
\`Blocks\`), keep it to ids or links: prose in a parsed field is skipped
silently, which hides the intent, and a lone word can be read as an id.

The body has one shape. \`## Goal\` always: what success looks like, which is
what \`done\` is judged by. \`## Tasks\` (checkboxes), or in its place a
\`## Ladder\` of ordered rungs, each landing as one or more commits.
\`## Notes\` (decision log, observations, blockers) when there are any. Once
there is a state to resume, or something to say about what may start,
\`## Status\`, the resume state: with the docs it names, a fresh session needs
nothing else to continue. A quest with an arc adds \`## Gates\`, a \`## Ledger\`
of open and declined items, and a \`## Landed\` log.

**Where a quest lives**: a cross-repo quest is \`quests/{slug}.md\`; a group
gets a short prefix dir with a \`CLAUDE.md\` overview and numbered files
\`{prefix}/{prefix}-{n}_{slug}.md\`. A quest in one repo lives with that repo's
lore (\`lore/{project}/TODO_{topic}.md\`) and declares its id with the \`Quest\`
field. \`quests/CLAUDE.md\` holds the conventions and the index, which is the
only discovery mechanism: every quest is listed there, wherever its doc
lives, and a check can hold the index to the files. An index row is a
pointer. The quest's state stays in its fields.

**Status**: \`open\` is a quest with no job on it; its Status section, where it
has one, says whether it is parked, designed, or ready to start.
\`active\` carries an \`Arc\`, its open job (see Arcs).
\`checkpoint\` is a quest stopped on something only the operator can do (a
manual check, a deploy, a pick among options, a ruling), and the note says
what. \`blocked\` waits on a dependency or on something outside the work.

**Done**: synthesize what was learned into lore. Update how the lore models
the domain; don't just append a summary. Add a short \`quests/HISTORY.md\` entry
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

**Writing** (\`writing/\`): philosophy, vision, and frameworks that span the
projects. "How the auth system works" is lore; "why autonomy matters for
software design" is writing. Lore doesn't depend on writing for
implementation context.

**Glossary** (\`GLOSSARY.md\`): shared definitions for the grimoire's named
patterns and domain terms. Start one only when a term keeps needing
re-explanation.

**Memory** (\`memory/\`): an agent harness keeps working memory (facts plus an
index) in a machine-local, unversioned store. Mirroring it into
\`memory/{repo}/\` makes it durable and lets it move between machines. Memory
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

Read ./references/tooling before building or changing a check, a survey,
or the memory sync. It has the repo registry they take their scope from,
what each has to get right, and which checks to write first.

Both of those read. The verb that writes is **tending**, which curates docs.
Changing a repo's code is other work.

**Tending** (\`tending/\`): curation passes over the grimoire's docs, plus a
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

1. **Start**: read the repo's own \`CLAUDE.md\`. For substantial or cross-repo
   work, also read \`lore/{project}/\` (\`CLAUDE.md\` for context, \`TODO.md\` for
   active work) and the quest index for goals touching the project.
2. **Validate**: run the repo's gate until it is green, and read its exit
   code, not a filtered view of its output.
3. **Finish**: update what the change made stale. That is the repo's own
   docs, the lore \`TODO.md\` (and \`CLAUDE.md\` for new decisions or changed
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
written as its \`Arc\` field while the job is open, so an arc is never a second
source of truth. Opening one writes the field and sets the status to
\`active\`; closing it removes the field and sets the status to what is true.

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
- **The board is derived.** The open arcs are the quests that carry an \`Arc\`
  field, so no list of them is kept by hand.

Worktrees are opt-in isolation, for an arc or for small parallel work
without the arc apparatus.

### The method

Read ./references/arc-method before opening, picking up, or closing an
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
tool-flavored (\`CLAUDE.md\`, with \`AGENTS.md\` linked to it for a harness that
reads the other name); the substrate isn't. Compose with filesystem and git
semantics (links, reference paths, sync scripts, sibling checkouts), not a
serving layer, so every link and path is a claim the checks can validate.

**What leans on the harness**: a context file loaded from a parent directory
(the workspace file), skills loaded by task, subagents (the arc method), a
memory store with hooks at a session's start and end (the memory mirror),
and a notice to the person when a session asks a question (an arc's closing
question). Without one of these, that part needs another route.
`,source:`skills/grimoire/SKILL.md`,headings:[{id:`layout`,title:`Layout`,level:2},{id:`core`,title:`Core`,level:2},{id:`lore-loresubject`,title:`Lore (lore/{subject}/)`,level:3},{id:`quests-quests`,title:`Quests (quests/)`,level:3},{id:`supporting-layers`,title:`Supporting Layers`,level:2},{id:`work-loop`,title:`Work Loop`,level:2},{id:`arcs`,title:`Arcs`,level:2},{id:`the-method`,title:`The method`,level:3},{id:`health`,title:`Health`,level:2},{id:`key-concepts`,title:`Key Concepts`,level:2}]},t=[{slug:`arc-method`,title:`The arc method`,content:`# The arc method

How a session runs an arc: a quest's open job, worked across many sessions in
one checkout. Read this before opening or picking up an arc, and when the
operator asks for the method on a task that has no quest. What an arc is, and
the invariants that hold around one, are in \`SKILL.md\` § Arcs.

These are defaults, and the quest's doc records an arc's deviations. A
**slice** is the unit of work that lands as one commit. The **ladder** is the
quest doc's ordered list of **rungs**, and a rung lands as one or more
slices. The **ledger** is the quest doc's list of open and declined items.
The **operator** is the person the sessions work for.

## Opening, picking up, closing

**Open** an arc:

1. Use the repo's main checkout, on its main branch. A worktree or a feature
   branch is the operator's choice, never a default.
2. Find the goal's quest, or create one. Its doc holds a Status section (the
   resume state), the ladder, the gates, the ledger, and a landed log. List
   it in the quest index. A quest whose doc lives in lore is also listed in
   that lore entry's file index.
3. Write the quest's \`Arc\` field and set its status to \`active\`.
4. Where the harness keeps memory, leave a pointer to the quest's doc there.

**Pick one up**:

1. Read the checkout's own docs and the conventions they name.
2. Read the quest's doc. Its Status section is the resume state; read the
   subdocs it names for the slice at hand.
3. Fill the session prompt at the end of this page from the doc, unless the
   operator gave one.
4. If another session may be live on the checkout, ask the operator before
   editing.

**Close** it by removing the \`Arc\` field and setting the status to what is
true: \`open\` when it is parked with a resume state, \`checkpoint\` when it
waits on the operator (the note says for what), \`done\` when the goal is met,
which starts the quest's own closing steps (\`SKILL.md\`, under Quests).

A task that wants the loop and not the record runs the method with no quest
and no doc. Nothing is opened or closed, and there is no state to resume
from.

## Roles

- **The session orchestrates.** It delegates code edits to writer subagents,
  keeps lore current between them, and owns every question to the operator.
  It edits code itself only when the edit is fully known and mechanical (a
  typo, a renamed import) and briefing a writer would cost more than making
  it, and it says so. Anything that needs judgment or exploration, or more
  than a couple of lines, goes to a writer.
- **One writer is alive at a time**, unless the work definitely cannot
  overlap: disjoint files, normally separate checkouts. A shared file or any
  doubt means one. A mechanical migration with a complete spec may run one
  writer per consuming repo, each confined to its checkout, when no other arc
  is live there (ask the operator when unsure) and each repo's gates pass
  before its commit. A judgment call a writer meets comes back to the
  orchestrator, not into the commit.
- **Reviewers and researchers are read-only**: they never edit the checkout,
  and a reviewer's mutants (see Control cases) run in a copy. Read-only research can fan out in
  parallel.
- **A brief carries what its subagent needs**: the docs to read, the slice's
  scope, the gates, and any limit on what may run on a shared machine. It
  asks the subagent to check the brief's own claims before acting on them.
- **The orchestrator may write instead.** When the slices are tightly
  coupled code the session already holds in context, where briefing a writer
  would rebuild most of that context, the operator may have the session
  write. A read-only reviewer then judges each slice from a saved
  diff while the tree moves on, and the review loop is unchanged. Slices on
  disjoint files may overlap, one in review while the next is written, each
  committed by its file list. If the quest's doc records no mode, ask the
  operator at the start.

## The review loop

A writer implements the slice, a read-only reviewer reports findings with
their tradeoffs, the orchestrator weighs them, one writer applies what it
accepts, and a review follows every writer pass. A reviewer looks at
correctness first and adversarially (inputs beyond the fixtures, malformed
input, input wrongly accepted), then the design, then whether the docs still
match. The quest's doc names any checklist of the arc's own.

The slice is not done until a round ends in one of these, or in a mix of the
last two:

- **An empty round**: a review round surfaces no real finding.
- **Every finding declined**: each is out of the slice's scope, already
  tracked, owed to other work, or refuted by the source, and each is
  _logged_, as tracked work or with what refuted it, never dropped. A
  finding that is real and in scope is not declinable, whatever severity its
  reviewer gave it: it gets a writer, and the loop continues.
- **Exact fixes**: every finding comes with the exact change, confined to
  comments, docs, wording, or test-only code, with no change in behavior and
  nothing else depending on it. The orchestrator applies them verbatim,
  reruns the full gates, and records the slice as closed on exact fixes and
  not re-reviewed.

Around the loop:

- **Any other applied change resets it**, the orchestrator's own direct edit
  included: its output is reviewed before the slice can close. A change to
  control flow, concurrency, auth, or a schema resets it however exactly the
  reviewer specified it.
- **A reviewer's proposed patch is a lead**, like a writer's work. Ask
  reviewers to lint what they propose, and rerun the gates on it either way.
- **A fix round is reviewed as a delta.** The next round reviews what moved
  against the snapshot taken before the fix writer started, in the context
  of the whole.
- **Treat a clean first round with suspicion.** A review usually finds
  something real.

## Commits

- **One reviewed commit per slice.** The work stays unstaged through its
  review rounds, and the orchestrator commits it once review closes the
  slice. Writers never stage or commit.
- **Unstaged work keeps a snapshot outside the checkout**, taken before
  every dispatch: a patch that includes untracked files, and the tree's
  hash. A wiped tree can then be
  rebuilt and proven identical, and a writer lost mid-round can be diffed
  against it.
- **A writer may take several related slices in one pass** when each still
  lands as its own commit, since agent rounds are the scarce resource. It
  keeps each part's edits in files the others don't touch where it can, and
  leaves a patch per part: applied in order the patches reproduce the working
  tree, and each prefix builds on its own. The orchestrator commits from the
  patches through the index, so an intermediate commit is never a guess, and
  one reviewer covers the batch.
- **Review continues after the commit**, as it does for any landed work.

## Gates

- **Every slice and every review round runs the arc's pinned gates.** A
  **baseline** is a gate's recorded result that later runs are held to, and
  it only moves forward. The quest's doc lists the gates, their baselines,
  and any gate known to be red, with why.
- **A gate measures the tip of the tree.** An intermediate commit is checked
  only by building its tree in isolation.
- **A skip that reports success is a gate that has stopped gating.** A capped
  or partial run fails or says so.
- **A test of one part says nothing about the layers the app puts around
  it.** One case through the assembled app pins the composition.

## Control cases

Before trusting a test, a harness, or a gate, show that it can give the other
answer: break the behavior on purpose (a mutant) and watch the named test
fail for the expected reason.

- **Run the mutant in a copy.** In the shared checkout it can be committed,
  or leave a stale build behind. A copy of a git worktree keeps its \`.git\`
  file, which points at the real repo: leave it out, or a commit made in the
  copy lands on the real branch.
- **A mutant that didn't build, a run that died at startup, and a failure for
  some other reason are no evidence.**
- **A control case checks the break that was tried**, not the guarantee the
  test claims. The reviewer tries breaks the writer did not.
- **A switch that can't be read stops the run.** Where mutants are built
  once and turned on at run time by a flag or a file, a run that cannot read
  the switch fails instead of running the original, or every survivor is a
  mutant that never ran.

## Observables

For a cleanup or refactor slice the reviewer's first question is whether it
moved an observable (a status code, a wire body, a stored shape, an exit
code, a printed string) and whether anyone noticed. A change that moves one
is a fix or a feature, with its own test shown to fail without the change,
never a refactor. If a test pins the current shape, someone chose it: read
why first.

## Discipline

- **Probe the reference first.** Where a reference implementation or a spec
  exists, probe it before implementing, and treat a disagreement with it as a
  bug, never a tolerance.
- **Write the fixtures first.**
- **Refuse, don't guess.** Where the reference, the spec, or the brief
  doesn't settle a question, stop and surface it.
- **A slice's scope is a fence.** When the work reaches past it, stop and
  surface it.
- **The checkout stays public-repo clean.** No arc narration and no
  reference to the grimoire goes into the implementation repo; what only the
  arc needs lives in the quest's doc.
- **A brief, a finding, and a ledger entry are leads.** Re-derive a claim
  before dispatching on it; the rule is in \`SKILL.md\` § Health, under
  "Leads, not facts".

## Reports and ledgers

- **The orchestrator saves each subagent's report** where the next reviewer
  can read it: a scratch directory outside the checkout and the grimoire.
  Ask for the report as the subagent's final message, since a harness may
  refuse a subagent's write of a report file.
- **A declined finding goes in the ledger**, logged by where the work lands
  (a later slice, another project's lore with a one-line pointer), not by
  the round that found it.
- **The quest's doc is the arc's memory**, updated as the session goes: the
  Status section, the landed log, the ledger.

## Forks

Forks go to the operator early and in batches. Check the ladder's leads first
(read-only research can run while the first writer works), then ask every
decision the checking turned up in one batch, so the operator answers while
agents work and no slice waits on a question.

- **A fork is what is public or hard to reverse**: a public name or a new
  module, a printed text when first proposed, a flag or an environment
  variable, a protocol or version constant, a dependency, a vendor patch, a
  CI change, a design's shape, a release.
- **An internal call is the session's.** When it moves no public or printed
  surface and the session leans firmly one way, the session makes it and
  lists it in its report as its own call, apart from the operator's rulings.
  When the lean is weaker, it acts if the call is cheap to undo, and notes
  it.
- **Each option carries its reason, its tradeoff, and how strongly the
  session leans toward it**; none is marked as recommended.

## Autonomous sessions

An operator may ask for a session that runs long without questions. The
method is the same, with the questions moved to the start.

- **Orient, then ask at the start.** Read the resume state, the specs of what
  may be built, and the state of each checkout. Then ask what shapes the run,
  in a batch or two: the ladder and how far it goes, which checkouts are free,
  who writes, what the session may decide alone, and the public names the
  ladder is known to need. After the answers it asks nothing.
- **The order is the session's.** Design docs, fixes, refactors, rewrites and
  features are taken in whatever order makes sense, within any order the
  operator ruled. The order may change as the work teaches.
- **A question it can't answer is saved, not asked.** Research comes first:
  the code, the recorded rulings, a probe. What is still the operator's goes
  where the next session looks for questions, written to be answered cold: the
  case, the options with their reasons and leans, what was learned, and what
  waits on it.
- **Where the method says to stop or ask, only the work that rests on the
  answer stops**, and the rest goes on. A scope fence, a gate failure review
  can't close, or a checkout another session may be using becomes a saved
  question. A slice set aside takes its own unstaged edits out of the tree,
  as a patch kept outside the checkout, which the question names.
- **What the session decides alone is marked as its own**, in one list the
  operator can confirm or reverse, and is never cited later as a ruling.
- **Not asking is not permission.** What needs the operator still needs them
  (a push, a release, a dependency, a deploy, a change to live data): it is
  saved like any other question.
- **The Status section is brought current as each slice closes**, not at the
  end, since the session may outlive its own context.
- **It runs until nothing is left that it may do**, or until its context runs
  out and the harness can't carry it on. Then it stops with no question: the
  bookkeeping, and a plain report of what landed, what it decided alone, and
  where the saved questions are.

## Stopping and handing off

- **Every stop ends on a question**, except in an autonomous session. When
  the session would otherwise go idle (the target reached, the ladder
  exhausted, a handoff, context running out), its last act is a question to
  the operator. The question is how the operator learns that the arc stopped.
- **Bookkeeping comes before the question**: the quest doc's Status section
  current, lore and any memory mirror committed, reviewed commits landed.
  Answering "stop" then costs nothing.
- **Stopping here is the first option**, and at a handoff it names what the
  operator must decide or do. After it come the continuations that fit the
  state, each naming its work (the next slice, a cleanup of what landed, a
  tracked declined finding, a check the session skipped) and each with its
  lean. A continuation can outrank stopping.
- **The question is asked once, at the stop.** It doesn't replace the forks
  asked early, and a question mid-session is not a stop. An answer that picks
  a continuation reopens the loop.
- **When the operator has said to end the session**, or answers the closing
  question with "stop", do the bookkeeping and close plainly, with no
  question: the operator is present and has already decided.
- **Hand off through the quest's doc.** On a scope-fence hit, a gate failure
  the review rounds can't close, or context running out: bring its Status
  section current with the precise state, the findings verbatim, the next
  action, and what sits unstaged, commit the lore, and stop on the question.
  Keep the question short, since the doc carries the detail.
  Unreviewed work stays unstaged for the next session. An autonomous session
  hands off only when its context runs out, and on its report.

## A session prompt

Fill the slots from the quest's doc and drop what doesn't apply. The prompt is
filled fresh each time and is not kept in lore, which holds the state it is
filled from.

\`\`\`
Pick up the {arc} arc: work through {target} in {checkout}.
You orchestrate: delegate code edits, keep lore current, own every question.

SETUP: read the checkout's docs, {quest doc} (its Status is the resume state)
  and the subdocs for the first slice. Follow the arc method.
LADDER: {the rungs in order, each with its scope and any decided design points}
GATES (every slice and review round): {commands, pinned baselines, gates known to be red}
CHECKPOINTS: ask only at {named forks} and at every stop. Hand off on a
  scope-fence hit, a gate failure review can't close, or context running out.
  (Autonomous: ask nothing after the start; save questions in {place}; on a
  fence or a gate failure, set the slice aside and go on.)
CLOSE: full gates, lore updated (Status, landed log, ledger), a summary
  of what moved against {baseline}, then the closing question
  (autonomous: a plain report, no question).
\`\`\`
`,source:`skills/grimoire/references/arc-method.md`,headings:[{id:`opening-picking-up-closing`,title:`Opening, picking up, closing`,level:2},{id:`roles`,title:`Roles`,level:2},{id:`the-review-loop`,title:`The review loop`,level:2},{id:`commits`,title:`Commits`,level:2},{id:`gates`,title:`Gates`,level:2},{id:`control-cases`,title:`Control cases`,level:2},{id:`observables`,title:`Observables`,level:2},{id:`discipline`,title:`Discipline`,level:2},{id:`reports-and-ledgers`,title:`Reports and ledgers`,level:2},{id:`forks`,title:`Forks`,level:2},{id:`autonomous-sessions`,title:`Autonomous sessions`,level:2},{id:`stopping-and-handing-off`,title:`Stopping and handing off`,level:2},{id:`a-session-prompt`,title:`A session prompt`,level:2}]},{slug:`tooling`,title:`Tooling`,content:`# Tooling

What a grimoire's own tools have to get right: the repo registry they take
their scope from, the memory sync, and the checks. Read this before building
or changing one. What the layers are, and the two kinds of check, are in
\`SKILL.md\` § Supporting Layers.

These are rules a working set of tools arrived at, not a design to build
whole.

## The repo registry

- **Scope comes from a declarative repo registry**: one file that lists the
  owned repos and the reference checkouts the work consults (spec forks,
  comparison codebases). The checks, the surveys, and the memory sync read
  it in place of lists of their own, and a check's opt-in or opt-out is a
  flag on the repo's entry, not a list inside the check.
- **The registry is itself a claim the checks validate**: its entries resolve
  on disk, and each checkout's remote matches.
- **Link it at the workspace root**, so a tool in a public repo reads it
  without naming the grimoire.
- **Adding a repo touches several files together**: the registry, the lore
  index, the workspace file's map. Keep a checklist, and let the checks
  catch a missed step.

## The memory sync

What a sync between the harness's store and the mirror has to get right:

- **It runs on its own**: capture when a session ends, restore when one
  starts. It never commits, so committing the mirror stays a deliberate
  act.
- **The mirrored set comes from the repo registry**, so no list is kept by
  hand, and memory found outside the set (a renamed repo, a worktree) is
  reported, not skipped.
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
- **Memory stays out of the checks**, beyond checking each index against its
  files. It names private work freely and isn't prose to lint.

## Checks

- **Write these first**, each for a claim that otherwise drifts unseen:
  links and paths in the grimoire resolve, the public repos name nothing
  private (the membrane), the quest index and dependency fields agree with
  the files, and what lore says of a repo (paths, dependencies) matches the
  repo.
- **A check that can't read its subject fails.** A tool that didn't answer,
  output cut short, a repo that wouldn't list: none of these reads as clean
  or as empty.
- **Generate before you check.** Drift between a doc's list and its source is
  better removed by generating the doc from the source than detected by a
  check that breaks on every reword.
`,source:`skills/grimoire/references/tooling.md`,headings:[{id:`the-repo-registry`,title:`The repo registry`,level:2},{id:`the-memory-sync`,title:`The memory sync`,level:2},{id:`checks`,title:`Checks`,level:2}]}];export{t as n,e as t};