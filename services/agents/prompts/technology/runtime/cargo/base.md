# Technology: Cargo

Constraints for Rust crates built with Cargo:
- `Cargo.lock` is committed, and CI builds and tests with `--locked`.
- `Cargo.toml` declares `edition` in its `[package]` table; without it, Cargo compiles with the oldest edition.
- Crates used only by tests, examples and benchmarks go in `[dev-dependencies]`, and crates used only by the build script in `[build-dependencies]`.
- The code passes `cargo fmt --check` and `cargo clippy` with warnings denied.
- Features only add functionality: enabling a feature never removes or changes what the default build or another feature provides.
