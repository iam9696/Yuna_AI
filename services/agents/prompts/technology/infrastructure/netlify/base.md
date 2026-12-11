# Technology: Netlify

Constraints for sites and functions deployed to Netlify:
- Build settings live in `netlify.toml` at the base directory, with `command` and `publish` declared under `[build]`.
- Redirect and rewrite rules are read top to bottom and the first match wins, with the rules of `_redirects` before those of `netlify.toml`; specific rules go before general ones, and a catch-all such as `/* /index.html 200` goes last.
- A rule whose path matches an existing file takes effect only when forced, with `force = true` in `netlify.toml` or `!` after the status in `_redirects`.
- Netlify Functions export a default handler that receives a web `Request` and a `Context` and returns a web `Response`.
- Secrets are set as environment variables through the Netlify UI, CLI or API; `netlify.toml` holds no secret.
