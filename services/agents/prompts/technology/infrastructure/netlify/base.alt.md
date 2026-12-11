# Technology: Netlify

Constraints for sites and functions that Netlify deploys:
- `netlify.toml` in the base directory carries the build settings, and its `[build]` section declares `command` and `publish`.
- Rules for redirects and rewrites are processed in order, first match taking effect, `_redirects` ahead of `netlify.toml`; narrow rules come before broad ones, and a catch-all like `/* /index.html 200` is the final rule.
- When a rule's path is also an existing file, the rule applies only if forced: `force = true` in `netlify.toml`, or `!` after the status in `_redirects`.
- Each Netlify Function's default export is a handler taking a web `Request` and a `Context` and returning a web `Response`.
- Every secret is an environment variable set through the Netlify UI, CLI or API; none is written in `netlify.toml`.
