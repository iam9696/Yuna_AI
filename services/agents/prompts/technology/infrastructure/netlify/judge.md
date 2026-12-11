# Technology: Netlify review

A site or function deployed to Netlify is defective when:
- build settings are missing from `netlify.toml`, or its `[build]` section lacks `command` or `publish`;
- a redirect or rewrite rule comes after an earlier rule, in processing order, that already captures its path, or a catch-all is not the last rule;
- a rule meant to apply over an existing file is not forced with `force = true` or `!`;
- a Netlify Function does not export a default handler taking a web `Request` and a `Context` and returning a web `Response`;
- a secret is written in `netlify.toml`.
