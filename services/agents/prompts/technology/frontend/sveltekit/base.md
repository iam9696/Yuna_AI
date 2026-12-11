# Technology: SvelteKit

Constraints for applications written with SvelteKit 2:
- A `load` function that uses the database, secrets or another server-only resource lives in `+page.server` or `+layout.server`; a `load` in `+page` or `+layout` runs on the server and in the browser.
- Server-only values are imported from `$env/static/private` or `$env/dynamic/private`, and values the browser reads from `$env/static/public` or `$env/dynamic/public`, with the `PUBLIC_` prefix.
- Server-only modules live under `$lib/server` or carry `.server` in their name, and no code that reaches the browser imports them.
- Form submissions are handled by the `actions` exported from `+page.server`, and the form uses `use:enhance`.
- `error()` and `redirect()` are called without `throw`, and never inside a `try` block that catches what they throw.
- Every `cookies.set`, `cookies.delete` and `cookies.serialize` call passes `path`.
