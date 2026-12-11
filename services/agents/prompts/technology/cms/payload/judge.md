# Technology: Payload review

Code built on Payload CMS is defective when:
- a Local API call that serves a user's request runs without `overrideAccess: false` and the `user`;
- a collection lacks an `access` function for `read`, `create`, `update` or `delete`;
- a field-level access function returns a query constraint instead of a boolean;
- a Local API call inside a hook does not pass the hook's `req`;
- a query leaves `depth` unset, or sets it deeper or shallower than the relationships it reads;
- `buildConfig` receives `secret` as a literal or not at all.
