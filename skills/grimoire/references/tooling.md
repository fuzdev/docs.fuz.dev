---
description: Tooling — the repo registry, what a memory sync has to get right, designing checks and which to write first, adding a repo
---

# Tooling

What a grimoire's own tools have to get right: the repo registry they take
their scope from, the memory sync, and the checks. Read this before building
or changing one. What the layers are, and the two kinds of check, are in
`SKILL.md` § Supporting Layers.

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
