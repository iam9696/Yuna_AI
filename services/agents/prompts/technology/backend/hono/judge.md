# Technology: Hono review

A server written against Hono 4 is defective when:
- a handler can finish without returning a `Response`;
- the entry file does not start the app the way its runtime requires: `serve({ fetch: app.fetch })` on Node, `export default app` on Bun, Deno and Cloudflare Workers;
- a handler reads its input with `c.req.json()`, `c.req.parseBody()` or `c.req.query()` instead of `c.req.valid(target)` behind a validator;
- bindings or context variables are read without being typed in the Hono generic, or Cloudflare Workers code reads bindings from `process.env`;
- an expected failure is answered without `HTTPException`, or errors become responses outside `app.onError`.
