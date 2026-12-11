# Technology: Testing Library

Constraints for UI tests that use Testing Library:
- The query order is the Testing Library priority: `getByRole` with an accessible name before anything else, then the label, placeholder, text and display value queries, then alt text and title, with `getByTestId` as the last resort; `container.querySelector` never appears.
- Every query is called on `screen`, never on what `render` returns.
- Use `getBy` for what has to be there, `queryBy` only to assert that something is absent, and an awaited `findBy` for what shows up later; inside `waitFor` go assertions and nothing with side effects.
- Interactions run through user-event 14: `userEvent.setup()` comes before the render and each action is awaited; `fireEvent` is kept for events user-event has no way to produce.
- No test inherits the document of another: when the test runner does not inject a global `afterEach`, the test setup runs `cleanup` in `afterEach`.
- No extra `act` call surrounds `render`, `fireEvent`, user-event actions or the async utilities.
