# Technology: Cargo review

A Cargo crate is defective when:
- `Cargo.lock` is not committed, or CI builds or tests without `--locked`;
- `Cargo.toml` has no `edition` in its `[package]` table;
- a crate used only by tests, examples or benchmarks sits outside `[dev-dependencies]`, or one used only by the build script sits outside `[build-dependencies]`;
- `cargo fmt --check` reports a file, or `cargo clippy` with warnings denied fails;
- enabling a feature removes or changes what the default build or another feature provides.
