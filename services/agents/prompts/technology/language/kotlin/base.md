# Technology: Kotlin

Constraints for Kotlin source files:
- Nullable values are handled with `?.`, `?:`, `let` or a smart-cast check; the `!!` operator is not used.
- Properties and local variables are declared with `val`, and with `var` only when they are reassigned.
- A collection that is not mutated has a read-only type (`List`, `Set`, `Map`), not a mutable one.
- Coroutines are launched in a scope tied to the lifetime of their owner; `GlobalScope` is not used.
- Blocking input and output inside a coroutine runs under `withContext(Dispatchers.IO)`; a `suspend` function is safe to call from the main thread.
- Code inside a coroutine that catches `Exception` or `Throwable` rethrows `CancellationException`; cancellation is never swallowed.
