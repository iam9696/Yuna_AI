# Technology: Convex

Constraints for backend functions written for Convex:
- Network calls and calls to third-party services run in actions; queries and mutations make none.
- Every public `query`, `mutation` and `action` declares `args` with validators from `v`.
- A function called only by other functions, the scheduler or crons is defined with `internalQuery`, `internalMutation` or `internalAction` and referenced through `internal`; none of them is public.
- A read that selects documents by a field uses `withIndex` on an index the schema defines; `.filter` on a database query is not used for that selection.
- Every promise returned by `ctx.db`, `ctx.scheduler` and `ctx.run*` is awaited.
- An action that reads data and writes based on it does both in one `ctx.runMutation`, not in separate sequential `ctx.runQuery` and `ctx.runMutation` calls.
