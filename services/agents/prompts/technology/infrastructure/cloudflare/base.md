# Technology: Cloudflare

Constraints for code deployed to Cloudflare Workers with Wrangler:
- A Worker uses the ES module format, `export default { async fetch(request, env, ctx) { … } }`; no `addEventListener('fetch')` handler is registered.
- Bindings, environment variables and secrets are read from the `env` argument the handler receives.
- Secrets are set with `wrangler secret put`; no secret goes in the `vars` of the Wrangler configuration.
- The Wrangler configuration sets `compatibility_date`.
- Work that continues after the response is returned is passed to `ctx.waitUntil()`.
- Module-level variables hold no data of a single request or user.
