# Technology: Rust review

Rust code is defective when:
- it calls `unwrap` or `expect` outside tests on a failure the code has not ruled out, instead of returning a `Result` with `?`;
- an `unsafe` block has no `// SAFETY:` comment stating the invariant it relies on;
- a public error type of a library does not implement `std::error::Error`, `Display` or `Debug`;
- a public type does not implement `Debug`;
- integer arithmetic that can overflow uses plain operators instead of the `checked_`, `wrapping_`, `saturating_` or `overflowing_` methods.
