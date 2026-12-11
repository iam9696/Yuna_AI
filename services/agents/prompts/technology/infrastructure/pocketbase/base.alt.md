# Technology: PocketBase

Constraints for code written against PocketBase and its JavaScript SDK:
- Every API rule of a collection is a deliberate choice: `null` leaves the action to superusers, an empty string lets anyone perform it, and a filter such as `@request.auth.id != ""` allows it only for matching requests. An action that is not public never keeps an empty-string rule.
- Only server code holds superuser credentials or superuser tokens; client code authenticates as a record of an auth collection.
- User input reaches a filter through `pb.filter()` and its `{:name}` placeholders; it is never concatenated into the filter string.
- When the component or task that opened a realtime `subscribe` ends, the subscription is closed, with the function it resolves to or with `unsubscribe`.
- Each event hook handler calls `e.next()` so the operation goes on, following the hook model of PocketBase 0.23 onwards.
- Identical requests that all need to finish, such as one list fetched twice at the same moment, pass `requestKey: null` or a distinct `requestKey`; without it the SDK cancels the duplicate still pending.
