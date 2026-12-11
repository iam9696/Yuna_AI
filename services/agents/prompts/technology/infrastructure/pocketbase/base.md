# Technology: PocketBase

Constraints for code that uses PocketBase and its JavaScript SDK:
- Each collection API rule is set on purpose: `null` keeps the action to superusers, an empty string opens it to anyone, and a filter such as `@request.auth.id != ""` grants it only to the requests it matches. No rule is left as an empty string for an action that is not public.
- Superuser credentials and superuser tokens are used only in server code; client code signs in as a record of an auth collection.
- A filter that carries user input is built with `pb.filter()` and `{:name}` placeholders, never by concatenating the input into the filter string.
- Every realtime `subscribe` is undone, through the function it resolves to or through `unsubscribe`, when the component or task that subscribed ends.
- Every event hook handler calls `e.next()` to let the operation continue, as hooks work since PocketBase 0.23.
- Identical requests that must all complete, such as the same list loaded twice at once, set `requestKey: null` or their own `requestKey`; otherwise the SDK cancels the pending duplicate.
