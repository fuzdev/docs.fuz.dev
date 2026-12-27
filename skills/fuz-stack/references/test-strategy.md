---
description: Test strategy — what a green run ran, choosing an oracle, proving a test can fail, kept faults, retiring a test
---

# Test Strategy

./testing-patterns.md is how a test is written. This is what makes a check
worth trusting: what it is judged against, whether it can fail, and where it
runs. It applies to TypeScript and Rust alike.

## What a green run ran

**A green gate is a claim about the legs it ran, and no others.**

- **A repo's testing doc says which command runs which legs**: the default
  gate, CI on a push, a scheduled run, and what runs only by hand (fuz's
  `docs/testing.md` § CI).
- **A leg that needs a server, a sibling checkout, a built binary, or a
  kernel feature is not in the default gate.** Run it before claiming what
  only it shows, and name the leg in the claim: "green on PostgreSQL", not
  "green".
- **A check too slow for the gate still has a gate**: a CI job of its own
  (gro's kept faults, fuz_app's fault replay), a scheduled workflow (the
  Rust-backed cross suites), or a named run before a release. A check that runs
  only when someone remembers it is a review signal.
- **Test the build that ships where the difference can matter.** A test
  binary built with test features or another profile shows that build's
  behavior. gro checks its shipped file from a run off the build tree.

### What the time buys

A slow leg is measured before it is cut: read the log for what is building,
what is running, and what is waiting.

- **Building**: link less (./rust-patterns.md §Testing has the Rust side),
  keep what a rerun rebuilds incremental, and leave out debug information
  nothing reads.
- **Waiting**: tests that each take a round minute are blocked on a timeout,
  not slow.
- **Running**: ask the narrowest question that settles it. A full fault pass
  runs every suite to learn which tests kill a fault; whether the recorded
  one still does takes one file.

Never by dropping a case: what a cut stops checking is named, and something
else holds it.

## Choosing an oracle

A test compares the code with something. Name what, and ask what mistake the
two could share.

| Judged against | Fits | Blind to |
| --- | --- | --- |
| Stated cases, as rows of data | a rule a person can read off and approve | the case nobody wrote |
| A second implementation (a differential) | twins on one contract, or a replaced library function against the original | a mistake both share, and any text both copy |
| A model in the tests | a decision small enough to state in a page | a mistake read from the same statement, so the stated cases stay |
| An outside witness held to the rule's statement | a kernel or a database that answers for itself | what the statement leaves out |
| Properties over a product of instances | bounds that must hold across many layouts | an instance the product lacks |

- **Before building an oracle between two copies of a rule, ask whether one
  copy can go.** fuz_app's cell rule ships as SQL alone, and its in-memory
  form is the tests' model. Two copies need a check between them for as long
  as both ship.
- **Match the method to what the code does.** Bytes that are read: enumerate
  short inputs. A decision over facts: a model, compared over every small
  case. State that changes: short walks of named steps, with the invariants
  checked after each.
- **Where two implementations read one input, enumerate the input**, the
  refused inputs included. gro's command-line walks found differences in
  lines one side refused, which no hand-written case had.
- **A model imports nothing from the code it checks**, and a test holds its
  imports to that (fuz_app's `cell_model.imports.test.ts`). It has one rule
  per row of the statement it models. Once it needs a condition no row has,
  or grows past a page or two, it is another implementation with the same
  blind spots: stop and rethink.
- **An oracle is never read against itself.** Compare an outcome with a
  control taken outside the thing under test (the same battery run outside
  every box), or a self-consistent mistake hides.
- **Hold an outside witness to the statement, not to a form made from the
  code.** gro writes what each subject may do at each path from the instance
  alone, and holds both its plan and the kernel's answers to that list, so a
  mistake the plan and its model share still fails.
- **A property counts the instances that meet its hypothesis**, and fails on
  none: a property over nothing passes. A property that only bounds what is
  granted passes a plan that grants nothing, so hold the granted half too.
  State what the model can't see.
- **Keep a found walk as its list of steps.** A seed picks steps by position,
  so a new kind of step reshuffles every committed seed off what it found. A
  census holds that the committed walks reach every kind of step and every
  outcome. Run the step, then judge: a skip keyed on the state before a step
  can hide the bug.
- **Name what is promised from intent**, not from the code or its docs: a
  list taken from either repeats its mistakes. The owner's yes on each line
  is the independent input, and a test that shows a line false is a bug or a
  ruling to revisit, never a line to reword.
- **Plant one before trusting a scan.** A check that has never found anything
  proves nothing about what it would find.

The stack uses no coverage tool and no property-testing dependency. A
generator is written in the test tree, seeded, with what it found kept as
data.

## Proving a test can fail

- **Probe the unchanged system first** (./testing-patterns.md §Tests that pin
  a change): a regression test is seen failing before the fix.
- **A mutation check breaks the behavior a test claims to pin and watches
  that test fail.** Name the test expected to fail and run it; a survivor is
  reported with the exact test to add. A reviewer runs mutants the writer
  did not: the writer's target what was built, a reviewer's what a careless
  edit would break.
- **Plant a mutant in a copy, never in the checkout**, where it can be
  committed or leave a stale build behind.
- **It verifies the mutation tried, not the guarantee the test advertises.**
  Probe the direction that passed before the change. Make fixture values
  differ from each other and from real defaults, or a default stands in for
  the value under test. A mutant that doesn't compile is no evidence.
- **A mutant that weakens a safety boundary runs where a breach is
  harmless**: a scratch home, a throwaway repository, an input that can't
  write anywhere real (./rust-patterns.md §Testing has the path-guard form).
- **A mutant no test can kill on this machine is held by review, and the
  code says so.** A contrived test is worse than the statement.

## Kept faults

A mutation check is thrown away after its round. A kept fault list stays in
the repo and runs again when the code it plants into changes. gro keeps one
for its box (`crates/gro_cli/tests/escape/faults.json`, `cargo xtask faults`),
fuz_app for its cell rules (`src/test/auth/cell_faults.ts`,
`npm run test:faults`), and fuz_schema for its library (`src/test/mutants.ts`,
`npm run mutate`).

What these three do:

- **A fault is an anchored text edit to the source**, never a switch in
  it. The text it replaces occurs exactly once, and a test in the default
  gate holds every fault to the tree, so an edit to faulted code fails the
  gate until the fault is updated. A fault whose text moved is redone or
  deleted, never skipped.
- **The clean tree goes first.** The tests must run and pass unplanted.
- **It plants in a copy** of the repo, synced from the working tree as a run
  starts, a Rust one with its own target directory. A killed run leaves
  nothing to recover, and the checkout stays free.
- **The run is a gate**: non-zero on an unexplained survivor or an error.

**A new list's faults name what must catch them**, and a catch for another
reason fails the run. gro names one test and what a line of its failure begins
with; fuz_app names the direction of the wrong answer (too much, too little)
and, for some faults, the test files; fuz_schema's name nothing yet, so any
failing test counts. A failure for another reason is no catch: another check
failing first, a statement the edit broke, a throw in the planted code, a
named test that was ignored or filtered out. So the line named is one only
that check prints: a bare `left: None` needs a message on its assertion first.

What some do, and the others could:

- **A fault no test can kill is marked with the reason** (fuz_app,
  fuz_schema), and one that a test kills after all fails the run: the
  reasoning was wrong.
- **The outcome is committed** (fuz_app): which tests kill each fault. A full
  run diffs against it, retiring a test reads it, and a replay runs each
  fault against its cheapest recorded killer alone, cheap enough for every push.
- **The checks are faulted too** (gro's `suite_` faults, fuz_schema's of its
  differential): a census, a floor, or a read-back that is dropped must fail
  something.
- **Each promise has a fault, or says why not** (gro), held by a census.

A fault is one mistake. Where a rule is stated in more than one text, one
fault plants it in all of them at once, which is what a comparison between the
texts can't see.

## Retiring a test

Rework is fine; lost coverage is not. A test goes only when all three hold:

1. **Each thing it asserts has a named holder at the same layer**: decision,
   SQL, HTTP, concurrency, or constraint. A model row never replaces an HTTP
   assertion.
2. **The checks that replace it kill every fault it killed**, where the code
   has a fault list, run against the old test first.
3. **If it was the only killer of a fault, the new holder lands first.**

The mapping from each retired assertion to its holder goes in the commit
that retires them.
