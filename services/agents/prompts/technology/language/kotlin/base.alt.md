# Technology: Kotlin

Constraints for code written in Kotlin:
- A nullable value goes through `?.`, `?:`, `let` or a smart-cast check, never through `!!`.
- `val` declares properties and local variables, `var` only those that get reassigned.
- A collection nothing mutates is typed read-only (`List`, `Set`, `Map`) rather than mutable.
- Every coroutine starts in a scope bound to its owner's lifetime, never in `GlobalScope`.
- A coroutine moves blocking input and output into `withContext(Dispatchers.IO)`, and any `suspend` function can be called from the main thread without harm.
- A coroutine that catches `Exception` or `Throwable` lets `CancellationException` through by rethrowing it; no cancellation is swallowed.
