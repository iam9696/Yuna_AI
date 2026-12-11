# Technology: Caddy

Constraints for a Caddyfile served by Caddy 2:
- Only Caddy 2 syntax is used: Caddy 1 directives like `proxy` and `gzip` are absent, replaced by `reverse_proxy` and `encode`.
- `caddy validate` accepts the Caddyfile.
- The Caddyfile's layout is the one `caddy fmt` produces.
- For a site addressed by its public domain name, automatic HTTPS does the work; certificate files and an HTTP-to-HTTPS redirect are not written by hand for it.
- `X-Forwarded-For`, `X-Forwarded-Proto` and `X-Forwarded-Host` are set by `reverse_proxy` on its own; no `header_up` adds them.
- Directives inside a site block execute in Caddy's predefined directive order, whatever order the file lists them in; `route`, or mutually exclusive `handle` blocks, impose any other order.
