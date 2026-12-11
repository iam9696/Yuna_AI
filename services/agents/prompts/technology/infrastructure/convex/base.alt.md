# Technology: Convex

Constraints for Convex backend functions:
- Actions are the only functions that make network calls or call third-party services; queries and mutations make no such call.
- `args` with `v` validators is declared on every public `query`, `mutation` and `action`.
- What only other functions, the scheduler or crons call is an `internalQuery`, `internalMutation` or `internalAction`, referenced through `internal`; such a function is never public.
- Selecting documents by a field goes through `withIndex` on an index declared in the schema; that selection is not done with `.filter` on a database query.
- No promise from `ctx.db`, `ctx.scheduler` or `ctx.run*` is left unawaited.
- When an action reads data and writes from what it read, one `ctx.runMutation` does both; the read and the write are not split into sequential `ctx.runQuery` and `ctx.runMutation` calls.
