# Technology: Cloudflare

Constraints for Cloudflare Workers code deployed through Wrangler:
- Each Worker is an ES module exporting `export default { async fetch(request, env, ctx) { … } }`; it registers no `addEventListener('fetch')` handler.
- The `env` argument of the handler is where bindings, environment variables and secrets are read from.
- `wrangler secret put` sets every secret; the `vars` of the Wrangler configuration hold none.
- `compatibility_date` is set in the Wrangler configuration.
- Anything still running after the response goes back is handed to `ctx.waitUntil()`.
- No module-level variable stores data belonging to one request or one user.
