# Technology: Mock Service Worker review

Network mocking with MSW 2 is defective when:
- a handler uses `rest`, or a resolver takes `(req, res, ctx)` or builds its response with `res` and `ctx` instead of returning `HttpResponse`;
- `setupServer` is imported from anywhere but `msw/node`, or `setupWorker` from anywhere but `msw/browser`;
- the tests do not start the server before all tests, reset its handlers after each test or close it after all tests;
- a test changes the network behavior by editing the shared handlers instead of prepending a handler with `server.use` inside that test;
- a test asserts that a request reached a handler, or on the shape of that request, instead of on what the code does with the response.
