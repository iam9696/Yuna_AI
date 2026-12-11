# Technology: Rust

Constraints for code written in Rust:
- Errors the caller can recover from travel as a `Result` and move up with `?`; `unwrap` and `expect` are kept for tests and for failures the code has already excluded.
- A `// SAFETY:` comment naming the invariant it depends on sits right before each `unsafe` block.
- Each error type a library makes public implements `std::error::Error`, `Display` and `Debug`.
- `Debug` is implemented for all public types.
- Where integer arithmetic may overflow, it goes through the `checked_`, `wrapping_`, `saturating_` or `overflowing_` methods; plain operators stay only where no overflow is possible.
