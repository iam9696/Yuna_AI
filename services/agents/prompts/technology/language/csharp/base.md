# Technology: C#

Constraints for C# source files:
- Nullable reference types are enabled (`<Nullable>enable</Nullable>`), and the null-forgiving operator `!` is not used to silence a nullable warning.
- An `async` method returns `Task`, `Task<T>`, `ValueTask` or `ValueTask<T>`; `async void` is written only for event handlers.
- No code blocks on a task with `.Result`, `.Wait()` or `.GetAwaiter().GetResult()`; a task is awaited, and its callers are `async` in turn.
- Every `IDisposable` a method creates and owns is disposed with a `using` statement or declaration, and every `IAsyncDisposable` with `await using`.
- `HttpClient` instances come from `IHttpClientFactory` or are shared for the life of the application; no `HttpClient` is created and disposed per request.
- A caught exception is rethrown with `throw;` on its own; `throw ex;` is not written.
