# Technology: Convex review

Convex backend functions are defective when:
- a query or mutation makes a network call or calls a third-party service;
- a public `query`, `mutation` or `action` has no `args` with `v` validators;
- a function that only other functions, the scheduler or crons call is public, or is referenced through `api` instead of `internal`;
- documents are selected by a field with `.filter` on a database query, or `withIndex` names an index the schema does not define;
- a promise from `ctx.db`, `ctx.scheduler` or `ctx.run*` is not awaited;
- an action reads with `ctx.runQuery` and then writes with a separate `ctx.runMutation` based on what it read.
