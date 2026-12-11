# Technology: Cloudflare review

Code deployed to Cloudflare Workers is defective when:
- a Worker registers an `addEventListener('fetch')` handler instead of exporting a module with a `fetch` handler;
- a binding, variable or secret is read from anywhere but the `env` argument of the handler;
- a secret is written in the `vars` of the Wrangler configuration;
- the Wrangler configuration has no `compatibility_date`;
- work that runs after the response is returned is neither awaited nor passed to `ctx.waitUntil()`;
- a module-level variable stores data of a single request or user.
