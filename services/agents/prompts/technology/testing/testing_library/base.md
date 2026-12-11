# Technology: Testing Library

Constraints for UI tests written with Testing Library:
- Queries follow the Testing Library priority: `getByRole` with its accessible name first, then label, placeholder, text and display value queries, then alt text and title, and `getByTestId` last; `container.querySelector` is not used.
- Queries go through `screen`, not through the object `render` returns.
- `getBy` queries what must be present, `queryBy` only asserts absence, and `findBy` is awaited for what appears later; a `waitFor` callback holds assertions only, never side effects.
- User interactions go through user-event 14: `userEvent.setup()` is called before rendering and every action is awaited; `fireEvent` covers only events user-event cannot produce.
- Each test starts with an empty document: with a test runner that injects no global `afterEach`, the test setup calls `cleanup` in `afterEach`.
- `render`, `fireEvent`, user-event actions and the async utilities are never wrapped in an extra `act` call.
