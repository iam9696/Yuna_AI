# Technology: PocketBase review

Code that uses PocketBase is defective when:
- a collection API rule is an empty string for an action that is not public, or a rule does not match who may perform the action;
- code served to a browser or shipped in an app authenticates as a superuser or holds a superuser token;
- a filter carries user input concatenated into the string instead of through `pb.filter()` and `{:name}` placeholders;
- a realtime subscription stays open after the component or task that opened it ends;
- an event hook handler returns without calling `e.next()` on a path that must let the operation continue;
- identical requests that must all complete run without `requestKey: null` or their own `requestKey`, so the SDK cancels one of them.
