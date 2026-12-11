# Technology: Testing Library review

A test written with Testing Library is defective when:
- it uses a lower-priority query where `getByRole` with an accessible name, or a label or text query, finds the element, or it queries with `container.querySelector`;
- it calls queries on the object `render` returns instead of on `screen`;
- it uses `queryBy` for anything but asserting absence, leaves a `findBy` unawaited, or puts a side effect inside a `waitFor` callback;
- it calls user-event without `userEvent.setup()` before rendering, leaves a user-event action unawaited, or uses `fireEvent` for an event user-event can produce;
- it finds the document of a previous test: the runner injects no global `afterEach` and the setup does not call `cleanup` in `afterEach`;
- it wraps `render`, `fireEvent`, a user-event action or an async utility in an extra `act` call.
