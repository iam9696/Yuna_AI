# Technology: Elysia

Constraints for servers written against Elysia:
- Plugins, state, decorators and routes are chained on one Elysia instance, each call building on the instance the previous one returns.
- Body, query, params and headers are declared with `t` schemas in the route's options; the handler reads the validated values from the context.
- A lifecycle hook or `derive` declared in a plugin applies only inside that plugin unless it declares `as: 'scoped'` or `as: 'global'`.
- A plugin registered from more than one place declares a `name`, and Elysia applies it once.
- The server exports `typeof app` as a type, and the Eden client imports it with `import type`.
