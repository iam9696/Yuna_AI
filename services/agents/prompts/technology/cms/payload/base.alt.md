# Technology: Payload

Constraints for code written on Payload CMS:
- Local API calls that act for a user pass that `user` with `overrideAccess: false`; left alone, the Local API ignores access control.
- Each collection defines `access` functions for `read`, `create`, `update` and `delete`; without them, any logged-in user may do all four.
- Access functions on a field return a boolean; a query constraint is returned only by collection-level access.
- Inside a hook, every Local API call receives the hook's `req` and stays inside the hook's transaction.
- `depth` is set on every query to the relationship depth it reads, and to `0` when only ids are read.
- The `secret` given to `buildConfig` comes from an environment variable; it is never written as a literal.
