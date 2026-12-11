# Technology: Mock Service Worker

Constraints for mocking the network with MSW 2:
- Every handler comes from `http` or `graphql`, and each resolver takes `request` and `params` from its argument and returns an `HttpResponse`; `rest`, `res` and `ctx` do not appear.
- Code running in Node imports `setupServer` from `msw/node`; code running in the browser imports `setupWorker` from `msw/browser`.
- Around the tests, the server starts listening before the first one, has its handlers reset after each one and is closed after the last one.
- When one test needs a different network behavior, it adds a handler in front with `server.use` inside that same test; the shared handlers stay on the default behavior.
- Assertions check what the code does with the mocked response, and never whether a request reached a handler or in what shape.
