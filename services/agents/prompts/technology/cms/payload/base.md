# Technology: Payload

Constraints for code built on Payload CMS:
- A Local API call made on behalf of a user passes `overrideAccess: false` and that `user`; the Local API skips access control by default.
- Every collection declares its `access` functions for `read`, `create`, `update` and `delete`; the default lets any logged-in user perform all of them.
- A field-level access function returns a boolean; only collection-level access returns a query constraint.
- A Local API call inside a hook passes the hook's `req` and runs in the same transaction as the hook.
- Each query sets `depth` to the relationship depth it reads, `0` when it reads only ids.
- `buildConfig` receives `secret` from an environment variable, never a literal.
