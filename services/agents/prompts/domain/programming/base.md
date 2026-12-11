# Domain: Programming

This artifact's subject matter is **software itself**: what is being built is
code, tooling, or a developer-facing system.

Vocabulary that applies:
- Contract, boundary, dependency, invariant, regression. Name components by
  responsibility, never by the file they happen to live in.

What "correct" means here:
- It type-checks, builds, and respects declared boundaries. Compiling is a
  floor, not a verdict.
- A unit is not finished while it has an unresolved dependency, or an export
  that nothing consumes when something was supposed to.
- Change is additive by default: existing exports survive, and any change to
  their shape is announced explicitly rather than discovered downstream.

The typical wrong assumption:
- That an idiom the ecosystem favours is a requirement of this project. The
  declared architecture outranks the popular pattern, every time.
