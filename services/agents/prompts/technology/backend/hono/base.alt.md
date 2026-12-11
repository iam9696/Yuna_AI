# Technology: Hono

Constraints for servers built with Hono 4:
- A handler always returns a `Response` made by `c.json`, `c.text`, `c.html`, `c.body` or `c.redirect`.
- The entry file matches the runtime the DATOS DE LA CORRIDA block declares: on Node, `serve({ fetch: app.fetch })` from `@hono/node-server`; on Bun, Deno and Cloudflare Workers, `export default app`.
- A validator middleware checks each input target (`json`, `form`, `query`, `param`, `header`), and handlers take that input from `c.req.valid(target)` instead of `c.req.json()` or `c.req.query()`.
- The Hono generic declares `Bindings` and `Variables`, which the code reads through `c.env` and `c.get`; Cloudflare Workers code takes bindings from `c.env` and not from `process.env`.
- An expected failure is an `HTTPException` thrown with its status, and `app.onError` is where errors become the response.
