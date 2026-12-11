# Technology: Elysia

Constraints for servers built with Elysia:
- The server is one chain on a single Elysia instance: plugins, state, decorators and routes each continue from the instance returned by the call before.
- A route declares `t` schemas for its body, query, params and headers in its options, and its handler takes the validated values from the context.
- Hooks and `derive` in a plugin stay local to the plugin; they reach further only with `as: 'scoped'` or `as: 'global'`.
- Every plugin used in more than one place has a `name`, which makes Elysia register it a single time.
- `typeof app` is exported as a type from the server and the Eden client brings it in with `import type`.
