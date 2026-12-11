# Technology: Fastify

Constraints for servers that run on Fastify 5:
- A route with a body, querystring or params carries their schema in its options, and Fastify checks the request against it before calling the handler.
- Route schemas are complete JSON Schemas: body, querystring and params each have `type: 'object'` with `properties`, never the bare-properties shorthand.
- For each status code a route answers with, it declares a response schema, and only the properties listed there are serialized.
- `fastify-plugin` wraps exactly the plugins whose decorators or hooks have to be visible in the parent scope; the rest remain encapsulated.
- An async handler either returns the payload or calls `reply.send` and returns `reply`; it does not do both.
- `fastify.listen` is called with an options object, `{ port, host }`, and no other signature.
