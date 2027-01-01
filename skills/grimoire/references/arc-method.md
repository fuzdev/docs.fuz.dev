---
description: The arc method — opening, picking up and closing an arc, roles, the review loop and its stopping rule, commits, gates, control cases, forks, autonomous sessions, stopping and handing off, a session prompt
---

# The arc method

How a session runs an arc: a quest's open job, worked across many sessions in
one checkout. Read this before opening or picking up an arc, and when the
operator asks for the method on a task that has no quest. What an arc is, and
the invariants that hold around one, are in `SKILL.md` § Arcs.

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
3. Write the quest's `Arc` field and set its status to `active`.
4. Where the harness keeps memory, leave a pointer to the quest's doc there.

**Pick one up**:

1. Read the checkout's own docs and the conventions they name.
2. Read the quest's doc. Its Status section is the resume state; read the
   subdocs it names for the slice at hand.
3. Fill the session prompt at the end of this page from the doc, unless the
   operator gave one.
4. If another session may be live on the checkout, ask the operator before
   editing.

**Close** it by removing the `Arc` field and setting the status to what is
true: `open` when it is parked with a resume state, `checkpoint` when it
waits on the operator (the note says for what), `done` when the goal is met,
which starts the quest's own closing steps (`SKILL.md`, under Quests).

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
  or leave a stale build behind. A copy of a git worktree keeps its `.git`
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
  before dispatching on it; the rule is in `SKILL.md` § Health, under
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

```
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
```
