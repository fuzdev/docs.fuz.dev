---
description: Rust binding crates — WASM (wasm-bindgen, component model), N-API, C FFI, npm packaging
---

# WASM and Native Bindings

**Applies to**: the Rust crates that deliver a library to another runtime:
`blake3` (hashing), `tsv` (parser and formatter: WASM, N-API, C FFI),
`pglet` (the embedded database), `fuz_schema` (JSON validation).
**Publishing stance**: a tool with both a native and a WASM build ships both
to npm and consumers choose by runtime (tsv); a library whose native side
isn't an npm addon ships WASM alone (blake3).

Each repo's `CLAUDE.md` owns its package list, build commands, and bench
numbers. This reference owns what the binding crates have in common.

## Targets

| Target | Tool | Reaches | Use for |
| --- | --- | --- | --- |
| WASM for JS | `wasm-pack` (wasm-bindgen) | browsers, Node, Deno, Bun | the portable npm package |
| N-API addon | the napi-rs crates, built with cargo | Node, Bun | the fast native npm package |
| C ABI `cdylib` | hand-written `extern "C"` | Deno FFI, Python | runtimes with a C FFI |
| WASM component | `cargo-component` (wit-bindgen) | Wasmtime and other hosts | sandboxed embedding, cross-host benches |

## Rules for any binding crate

- **A binding crate is a thin wrapper over a core crate**, one crate per
  technology. Where several bindings export the same operations, the export
  bodies are defined once in a shared crate and each binding only adapts
  types (tsv's `tsv_binding` macros behind `tsv_wasm`, `tsv_napi`, and
  `tsv_ffi`), so the bindings can't disagree about what an export does.
- **A failure the input causes is returned as a value; only misuse throws.**
  tsv's exports return `{ok: false, error}` for a parse failure or refusal
  and throw only for a bad argument, the size cap, or an internal failure.
  A component export returns `result<T, E>` with a small typed error enum. A
  bare wasm-bindgen `Result<T, JsError>` is fine for a library whose only
  failure is misuse (blake3's wrong key length).
- **Cross the boundary few times, with flat data.** An AST crosses as one
  binary buffer (tsv's tape, written in the same walk as its JSON wire) that
  a generated JS decoder turns into the tree; a JSON string through the
  engine's `JSON.parse` measured slower, and building the object graph node
  by node through `serde-wasm-bindgen` slower still. Bytes cross as views. A
  hot validator lends a buffer in module memory that the caller writes into
  (`fuz_schema_wasm`'s `input_ptr`), so nothing is copied. A stream helper
  batches small chunks before each crossing (blake3's `hash_stream`).
- **Reuse allocations across calls** with per-thread parked stores and
  arenas (see ./rust-perf.md §Stores and arenas). Under WASM the
  thread-local is a module static.
- **An instance must stay callable after a failed call.** Take-and-park
  state instead of holding a guard, so a trap or a caught panic leaves no
  poisoned slot. Where the host can't recover (a stack overflow), give it a
  way to reinstantiate.
- **Panic strategy is part of the binding's contract.** `catch_unwind` at a
  C entry point and `#[napi(catch_unwind)]` do nothing under
  `panic = "abort"`. An N-API addon needs `panic = "unwind"`, since an abort
  kills its host process, and `panic` can't be set per package, so the addon
  builds on a named profile that inherits `release` (tsv's `napi`), and is
  benched and tested on it. tsv's WASM and C FFI builds keep abort.
- **Under abort a WASM panic is a bare trap with no message**, so a panic
  hook forwards the message to `console.error` first
  (`console_error_panic_hook`, or a direct `console.error` import).
- **A C ABI passes buffers as pointer plus length**, and the caller frees
  each exactly once through an exported free (`tsv_free(ptr, len)`), with
  one free function per payload layout whatever the status. The verdict is
  a status out-param: a failed call's payload is a JSON error object, but a
  caller never sniffs the payload for it, since a success payload is
  arbitrary text. State the contract in full: an input is readable for its
  length and not mutated during the call (validate UTF-8 and report it,
  don't demand it), and out-params are valid for writes, aligned, and don't
  overlap the input.
- **`unsafe` follows the boundary-crate rule** (see ./rust-patterns.md
  §Lints): the full workspace lint table re-declared, `unsafe_code = "deny"`
  with per-item lifts and `// SAFETY:` comments (tsv's `tsv_ffi` and
  `tsv_napi`, held to the workspace table by a test). `"allow"` stays right
  where a macro emits the unsafe (wit-bindgen). A binding that emits none
  keeps `[lints] workspace = true`.
- **The generated module is not the public API.** A hand-written entry wraps
  it: it owns the options bag and its errors, bridges wasm-bindgen's
  camelCase to snake_case (`initSync` exported as `init_sync`), and is shared
  between a tool's WASM and native packages so they present one surface. The
  generated declarations type only the raw module.
- A class that owns WASM memory keeps wasm-bindgen's `free()` and
  `Symbol.dispose`, so consumers write `using hasher = new Blake3Hasher();`.

## wasm-bindgen builds

- **An npm package builds with `wasm-pack --target web`**, the one JS target
  that serves every runtime, and a patch step generates the published
  entries beside it. Both export the same API, so code written for one runs
  on the other (tsv's Node entry adds `wasm_module`). The Node entry
  initializes at import (`readFileSync` plus `initSync`) and still exports
  `init` and `init_sync`, which have nothing left to do. The browser entry
  needs `await init()` and guards every export that reaches the module
  against use before it, and overlapping `init()` calls share one promise:
  wasm-bindgen's own init checks only for a finished module, so a second load
  would replace the module under a live instance.
- **The patch sets `sideEffects` to the Node entry.** wasm-pack's manifest
  declares it side-effect-free, and its import-time init is the side effect:
  a tree-shaking bundler would otherwise skip it.
- **wasm-opt must be told every feature the module uses**, or it rejects the
  instructions. Set them in `[package.metadata.wasm-pack.profile.release]`:
  `--enable-bulk-memory` and `--enable-nontrapping-float-to-int` for what
  the current toolchain emits by default, the target baseline's
  `--enable-sign-ext` and `--enable-mutable-globals` where wasm-opt asks for
  them, and one `--enable-*` per `-Ctarget-feature` the build sets
  (`+simd128` → `--enable-simd`).
- **A `RUSTFLAGS` or `CARGO_ENCODED_RUSTFLAGS` in the environment replaces
  the `rustflags` in `.cargo/config.toml`**, even when it's empty, and a
  target feature set there drops out with no error. So a build script settles
  `RUSTFLAGS` itself: blake3 sets it whole, and tsv unsets it along with
  `CARGO_ENCODED_RUSTFLAGS`, which cargo reads first.
- **Two packages, not two profiles.** Builds that differ by a target
  feature and the cargo feature it needs are two thin `cdylib` crates over
  one core, each with its own `RUSTFLAGS` and package, and which one a
  runtime should use is measured: blake3's SIMD build is faster on large
  inputs in Deno and Node and slower in Bun, so its no-SIMD build is right
  there and wherever bundle size matters. A feature subset of one crate is a
  `--no-default-features --features …` build published under its own name
  (tsv's format-only and parse-only packages).
- **Gate the artifact's size** with a committed band or ceiling checked by
  script. An unexplained jump means the build reached code it didn't before.
  Raise a ceiling only for growth that is meant.
- Browser-only machinery (OPFS bindings and the async glue they need) sits
  behind a default-off feature, outside the artifact the package ships and
  the size gate measures.
- The `talc` allocator for a long-lived instance, and an exact
  `wasm-bindgen` pin where one is needed: ./rust-dependencies.md.

## Component model

Used for blake3's Wasmtime component, which exists for cross-host benches.
Its `wit/`, `blake3_component` crate, and the `blake3_bench_wasmtime` host
are the working setup.

- Package under the `fuzdev` namespace (`fuzdev:blake3`).
- One-shot functions for stateless operations, a **resource** for stateful
  streaming. A resource's methods receive `&self`, so its state sits in a
  `RefCell`.
- Build with `cargo component build` for `wasm32-wasip1`, speed-optimized
  (`opt-level=3`), since a host can spend bytes for speed where a browser
  bundle can't.
- On the host, the owner of a resource handle must call `resource_drop`, or
  the guest instance leaks.

## Package naming

A WASM artifact carries a `wasm` suffix wherever it could be mistaken for a
native build; native stays bare. Each namespace spells it its own way:

- crate: `<name>_wasm` (snake_case; the generated `*_bg.wasm` follows it)
- npm: `@fuzdev/<name>-wasm` (kebab), with a feature subset between name and
  suffix (`@fuzdev/tsv-format-wasm`) and a codegen variant after it
  (`@fuzdev/blake3-wasm-small`)
- N-API: a bare loader package (`@fuzdev/tsv`) over per-platform packages
  `@fuzdev/<name>-<triple>`

The kebab spelling is a deliberate exception to the scope's snake_case
library names (`@fuzdev/fuz_util`): a per-runtime delivery of a tool is named
as its peers in the wider ecosystem name theirs, and one tool's whole npm
surface spells one way. Every delivery of a CLI is invoked by the same bare
name.

## Testing

A binding is tested where its bugs are, at the boundary: from the consumer
language, per runtime, against shared vectors, with the native and WASM
builds held to the same expectations. A crate that is all boundary may keep
no Rust unit tests at all (blake3), with `cargo test` as a compile gate.

The assembled npm package gets checks of its own, after the build and before a
publish, and they fail when the package isn't built:

- **The manifest against the disk**: every target in `exports` and every entry
  of `files[]` exists, `name` is the npm name, and `sideEffects` names what
  initializes at import.
- **The declarations**: every `types` target ships, and a relative import
  inside a `.d.ts` resolves for a consumer (tsv requires its `.js` extension,
  pglet that the file it names ships).
- **Every entry, loaded under Node.** What Node resolves is imported by bare
  specifier through a `node_modules`, so `exports` is what finds it: a
  temporary one that links the build, or an install of the packed tarball,
  which alone shows a file missing from `files[]`. The browser entry is
  imported by path: it throws before `init()` and works after.
- **The artifact's size**, against its band.

The publish script is a dry run unless `--wetrun`, can be run again after a
partial failure, and reads only npm's `E404` as "not published": any other
`npm view` failure stops it.
