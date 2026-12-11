# Technology: Fastify review

A server written against Fastify 5 is defective when:
- a route receives a body, querystring or params without declaring their schema in its options;
- a route schema for body, querystring or params is the bare-properties shorthand instead of a full JSON Schema with `type: 'object'`;
- a route has no response schema for a status code it answers with;
- a plugin whose decorators or hooks must reach the parent scope is not wrapped with `fastify-plugin`, or a plugin that should stay encapsulated is;
- an async handler both calls `reply.send` and returns a payload;
- `fastify.listen` is called with positional arguments instead of an options object.
