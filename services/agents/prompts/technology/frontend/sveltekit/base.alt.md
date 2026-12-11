# Technology: SvelteKit

Constraints for applications built with SvelteKit 2:
- `load` code that reaches the database, secrets or any other server-only resource sits in `+page.server` or `+layout.server`; the `load` of `+page` or `+layout` runs both on the server and in the browser.
- Values only the server may see come from `$env/static/private` or `$env/dynamic/private`; values read in the browser come from `$env/static/public` or `$env/dynamic/public` and start with `PUBLIC_`.
- A server-only module sits under `$lib/server` or has `.server` in its name, and nothing that reaches the browser imports it.
- Forms are submitted to the `actions` exported by `+page.server`, with `use:enhance` on the form.
- `error()` and `redirect()` are called with no `throw` in front, and outside any `try` block that would catch what they throw.
- `path` is passed on every `cookies.set`, `cookies.delete` and `cookies.serialize` call.
