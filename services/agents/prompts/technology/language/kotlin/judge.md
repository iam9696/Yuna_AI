# Technology: Kotlin review

Kotlin code is defective when:
- it uses the `!!` operator;
- it declares with `var` a property or variable that is never reassigned;
- it gives a mutable collection type to a collection that is never mutated;
- it launches a coroutine in `GlobalScope`;
- a coroutine runs blocking input or output outside `withContext(Dispatchers.IO)`, or a `suspend` function blocks the thread that calls it;
- a coroutine catches `Exception` or `Throwable` and swallows `CancellationException`.
