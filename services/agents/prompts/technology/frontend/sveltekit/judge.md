# Technology: SvelteKit review

An application written with SvelteKit 2 is defective when:
- a `load` in `+page` or `+layout` uses the database, secrets or another server-only resource instead of living in `+page.server` or `+layout.server`;
- an environment value is read from `process.env` or `import.meta.env`, or from a `$env` module of the wrong side, or a public value lacks the `PUBLIC_` prefix;
- a server-only module is outside `$lib/server` and has no `.server` in its name, or code that reaches the browser imports one;
- a form that writes data is handled outside the `actions` of `+page.server`, or the form lacks `use:enhance`;
- `error()` or `redirect()` is written with `throw`, or sits inside a `try` block that catches what it throws;
- a `cookies.set`, `cookies.delete` or `cookies.serialize` call has no `path`.
