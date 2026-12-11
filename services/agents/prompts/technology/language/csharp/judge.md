# Technology: C# review

C# code is defective when:
- its project does not enable nullable reference types, or it silences a nullable warning with the null-forgiving operator `!`;
- an `async` method other than an event handler is `async void`;
- it blocks on a task with `.Result`, `.Wait()` or `.GetAwaiter().GetResult()`;
- an `IDisposable` or `IAsyncDisposable` it creates and owns is not disposed through `using` or `await using`;
- it creates and disposes an `HttpClient` per request instead of using `IHttpClientFactory` or a shared instance;
- a `catch` block rethrows with `throw ex;`.
