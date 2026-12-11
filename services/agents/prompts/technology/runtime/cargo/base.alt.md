# Technology: Cargo

Constraints for Rust crates that Cargo builds:
- The repository includes `Cargo.lock`, and every CI build and test command passes `--locked`.
- The `[package]` table of `Cargo.toml` sets `edition`; a manifest without it is compiled with the oldest edition.
- A crate needed only by tests, examples or benchmarks is declared in `[dev-dependencies]`; one needed only by the build script, in `[build-dependencies]`.
- `cargo fmt --check` reports nothing, and `cargo clippy` with warnings turned into errors passes.
- A feature can only add: turning it on never takes away or alters what the default build or any other feature gives.
