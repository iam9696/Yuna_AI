# Technology: Elysia review

A server written against Elysia is defective when:
- a plugin, state, decorator or route is registered in a separate statement outside the chain of the instance;
- a route that receives a body, query, params or headers declares no `t` schema for them in its options, or its handler reads unvalidated input;
- a hook or `derive` in a plugin is meant to cover routes outside it and declares neither `as: 'scoped'` nor `as: 'global'`;
- a plugin registered from more than one place has no `name`;
- the Eden client imports the server as a value instead of `typeof app` with `import type`.
