# Technology: Fastify

Constraints for servers written against Fastify 5:
- Each route that receives a body, querystring or params declares a schema for them in its options; Fastify validates the request against it before the handler runs.
- Every route schema is a full JSON Schema, with `type: 'object'` and `properties` for body, querystring and params; the shorthand of bare properties is not used.
- Each route declares a response schema per status code; Fastify serializes only the properties it lists.
- A plugin whose decorators or hooks must reach its parent scope is wrapped with `fastify-plugin`; any other plugin stays encapsulated.
- An async handler returns its payload, or calls `reply.send` and returns `reply`, never both.
- The server starts with `fastify.listen({ port, host })`, the options object being the only form.
