---
description: Rust performance — measuring and gating changes, stores and arenas, hot-path idioms, locks
---

# Rust Performance

**Applies to**: every Rust workspace in the ecosystem. ./rust-patterns.md
covers shape; this covers speed, and mostly how a speed claim gets made.
General Rust performance practice is assumed and not restated.

Constraints: stable Rust with no `#![feature]`, `unsafe_code = "forbid"`
outside boundary crates, tokio.

## Measure

**A perf claim comes from a harness, not from reasoning.** State what was
measured, on what, against what.

- **Gate a change against its base** where the repo has the harness: it
  builds the base revision and the candidate and runs them interleaved, in
  fresh processes, in one sitting (gro's
  `cargo xtask bench <suite.json> --counters --base <rev>`, tsv's
  `npm run perf:ab -- <base>`; each compares instruction counts and wall).
  A move past the repo's threshold is fixed or carries a written reason in
  review. pglet records timings on a quiet box (`cargo xtask measure`) with
  no base comparison.
- **A reading from another sitting is a lead, not a result.** Two sittings
  of one binary can differ on wall-clock by more than the change under
  test, so a win or a regression is claimed from a side-by-side run.
- **Prefer instruction counts where the harness has them**
  (`instructions:u` under `perf stat`): they repeat where wall-clock follows
  load and CPU frequency. Report wall and cycles beside them, because an
  instruction count is blind to code size, to cache and store stalls, and
  to code layout: a change that removes instructions can still lose wall
  time.
- **Every comparison states its noise floor**: the same build measured
  against itself (gro's A/A noise row, tsv's `perf:ab HEAD HEAD`), a fresh
  process per sample, medians. A difference inside that spread isn't a
  result.
- **A wall-clock reference run needs a quiet machine.** Never time beside a
  build or another bench, say so when a number came from a loaded machine, and
  ask before recording a baseline on a shared workstation. gro's
  `--attest-quiet` records that the machine was quieted by hand.
- **Measure what ships.** A binding is benched from its consumer language
  across the real boundary. Native rows load the build users get, including
  profile-guided optimization where the shipped artifact has it (tsv's
  `build:pgo`: trained on corpora held out from the measured set, gated on a
  fully applied profile and on output byte-identical to a plain build). An
  A/B of a source change builds both sides plain: retraining a profile per
  side would compare two trainings.
- **Corpora are pinned.** Benches and audits read real code from the
  `corpora` checkout at a recorded tree, so two runs measure the same bytes.
- **Profile with Linux `perf`** on the `profiling` profile
  (./rust-patterns.md §Release profile), which is `release` with symbols
  kept: `perf record --call-graph=dwarf`, then `perf report` and
  `perf annotate`. `heaptrack` for allocation sites.
- **Sizes are gated like speed**: a WASM artifact has a committed size band
  or ceiling checked by script, and a type whose size matters is pinned with
  `const _: () = assert!(size_of::<T>() == N);`.
- There are no `[[bench]]` targets and no bench framework. A repo with enough
  to measure has a harness crate or scripts that own sampling and statistics
  (`gro_bench`, `pglet_bench`, tsv's `benches/`).

## Stores and arenas

The allocation pattern for a parser or formatter called once per file in a
loop, as tsv builds it (`tsv_lang::store` for a parse, a doc arena for a
format): a tree is written into per-document **stores**, one `Vec` of plain
rows per row type, where an edge is a typed `u32` id and a list is a run
over a store. Nothing is allocated per node, and a store is rewound between
documents, not freed.

- **Park the reusable state per thread, and take and park it: no `RefCell`
  guard.** One value per thread in a `Cell<Option<Box<T>>>`, boxed so a take
  moves a pointer. Each call takes it out and parks it back rewound, so the
  capacity the largest input grew is kept and per-call allocation amortizes
  to zero. A nested call finds the slot empty and pays one fresh allocation
  instead of panicking, and the slot recovers after a `catch_unwind` or a
  WASM trap, where a held guard would leave the instance unusable. A caller
  that owns its loop holds the same slot itself (tsv's `Formatter`).
- **Turn store-borrowed work into an owned return before the park.** An id,
  a run, or a pooled text means something only to the stores that minted
  it, until their next rewind: a stale one reads some other row, in bounds,
  with no panic. An internal feature for tests and audits stamps stores and
  handles to catch that (`_internal_store_check`).
- **Capacity parked for a loop (a binding's or a `Formatter`'s) is kept,
  never trimmed.** It is released by dropping its holder: the `Formatter`, the
  thread, or the WASM instance. A one-shot free function parks up to a cap and
  drops anything larger, which bounds what a thread retains between calls.
- **A row is plain `Copy` data** (ids, runs, spans, pooled-text handles), so
  a rewind drops nothing and a list is copied into its store as a block. A
  by-value copy of a row has its own address: a memo keyed by a row's
  address takes a reference into the store, never a copy.
- **A bump arena holds only plain data.** It never runs `Drop` for what it
  holds, so a global-heap `String` or `Vec` moved into one leaks. `bumpalo`
  is `Bump` alone through its safe API, and only in dev tooling.

## Hot-path idioms

- **Keep `Result` small.** `Result<T, E>` is as large as its larger arm, so a
  fat error taxes every hot `Ok` path. tsv's `Error` is a pointer-sized
  newtype over a boxed private payload, pinned by a `const` size assert;
  callers read accessors and no signature mentions a `Box`. Don't box at the
  call site instead (`Result<T, Box<Error>>`): that's a second indirection
  for nothing.
- **A new or changed inline attribute on a hot path is a measured
  decision.** A workspace release build already inlines across crates
  (`lto = true`, `codegen-units = 1`), so `#[inline]` isn't needed there for
  visibility; a crate published as a library can't count on its consumer's
  profile, so its small hot accessors carry it. Beyond that, reshaping an
  inlined probe can un-inline it, and an out-of-line leaf's real cost is
  paid by its caller. `#[cold]` goes on error constructors and formatters.
- **Compact index types**: tsv's `Span { start: u32, end: u32 }` halves span
  memory against `usize` pairs. The 4 GiB cap that buys is enforced by an
  explicit too-large error at the entry point.
- **`SmallVec` where a histogram says most instances fit inline** (tsv's
  printer buffers), sized from lengths measured on the corpus the change is
  then graded on. Grade it on the measured allocation and wall delta, not on
  a spill rate: a high rate over a small population changes nothing.
- **Don't round-trip a closed set through serde on a hot path.** Match the
  literals in a `parse(&str)` and single-source `as_str`, `Display`, and the
  serde rename from the same table.

## Locks

- **`parking_lot`** for short sync sections in a crate that already depends
  on it: no poisoning, so no `Result` at every lock under `unwrap_used`.
- **`std::sync`** elsewhere; don't add the dep for one lock. New code
  recovers a poisoned guard with `unwrap_or_else(PoisonError::into_inner)`
  when the protected state stays valid after a panic, in place of a
  suppressed `.lock().unwrap()`.

## Unsafe for speed

No workspace has a performance-justified `unsafe` crate. The bar for the
first one: the unsafe kernel sits in its own boundary crate
(see ./rust-patterns.md §Lints), a committed bench shows it wins by a margin
worth the audit cost, and a safe fallback stays beside it. "The compiler
should be able to prove this" and dodging a `clone()` don't clear it.

## Not adopted

No workspace's own code has any of these. Each needs a measurement that
calls for it (a contended map is a profiling result before it's a redesign)
and dependency approval (see ./rust-dependencies.md):

- a Rust bench framework (Criterion, Divan)
- a sharded or lock-free map, or a hand-rolled lock-free structure
- a zero-copy archive format (`rkyv`); wire surfaces stay on `serde_json`
- a global allocator swap for native binaries (`talc` under WASM is the one
  allocator in use, ./wasm-patterns.md)
- a thread-per-core runtime in place of tokio
- runtime CPU-feature dispatch; builds target one feature set, and SIMD comes
  from `target-feature` flags and crate features. `std::simd` is
  nightly-only on the pinned toolchain.
