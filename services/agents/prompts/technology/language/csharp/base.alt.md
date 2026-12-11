# Technology: C#

Constraints for code written in C#:
- The project turns on nullable reference types (`<Nullable>enable</Nullable>`), and no nullable warning is hidden with the null-forgiving operator `!`.
- `async` methods return `Task`, `Task<T>`, `ValueTask` or `ValueTask<T>`; only an event handler is `async void`.
- A task is never waited on synchronously through `.Result`, `.Wait()` or `.GetAwaiter().GetResult()`; it is awaited, and whoever calls it is `async` as well.
- An `IDisposable` that a method creates and owns ends in a `using` statement or declaration; an `IAsyncDisposable` ends in `await using`.
- An `HttpClient` is taken from `IHttpClientFactory` or shared across the whole application lifetime, never built and disposed for each request.
- Inside a `catch`, the exception goes back up with a bare `throw;`, never with `throw ex;`.
