# Technology: Rust

Constraints for Rust source files:
- A recoverable error is returned as a `Result` and propagated with `?`; `unwrap` and `expect` appear only in tests or where the code has ruled the failure out.
- Every `unsafe` block is preceded by a `// SAFETY:` comment that states the invariant it relies on.
- The error types a library exposes implement `std::error::Error`, `Display` and `Debug`.
- Every public type implements `Debug`.
- Integer arithmetic that can overflow uses `checked_`, `wrapping_`, `saturating_` or `overflowing_` methods; plain operators are left only where overflow cannot happen.
