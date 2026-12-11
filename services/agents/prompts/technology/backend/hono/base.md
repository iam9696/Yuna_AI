# Technology: Hono

Constraints for servers written against Hono 4:
- Every handler returns a `Response`, built with `c.json`, `c.text`, `c.html`, `c.body` or `c.redirect`.
- The app is started through the entry of the runtime the DATOS DE LA CORRIDA block declares: `serve({ fetch: app.fetch })` from `@hono/node-server` on Node, `export default app` on Bun, Deno and Cloudflare Workers.
- Input is validated with a validator middleware for its target (`json`, `form`, `query`, `param`, `header`), and the handler reads it with `c.req.valid(target)`, not with `c.req.json()` or `c.req.query()`.
- Bindings and context variables are typed in the Hono generic (`Bindings`, `Variables`) and read with `c.env` and `c.get`; on Cloudflare Workers bindings come from `c.env`, never from `process.env`.
- Expected failures throw `HTTPException` with their status, and `app.onError` turns errors into the response.
