# Technology: Mock Service Worker

Constraints for network mocking with MSW 2:
- Handlers are built with `http` or `graphql`, and their resolvers return `HttpResponse`, reading `request` and `params` from their argument; `rest`, `res` and `ctx` are not used.
- `setupServer` is imported from `msw/node` for code that runs in Node, and `setupWorker` from `msw/browser` for code that runs in the browser.
- In tests, the server listens before all tests, resets its handlers after each test and closes after all tests.
- A test that needs another network behavior prepends a handler with `server.use` inside that test; the shared handlers keep the default behavior.
- Tests assert on what the code does with the mocked response, never on whether or how a request reached a handler.
