# Technology: Caddy

Constraints for a Caddy 2 server configured with a Caddyfile:
- The configuration is written for Caddy 2; Caddy 1 directives such as `proxy` and `gzip` are not used, and `reverse_proxy` and `encode` take their place.
- The Caddyfile passes `caddy validate`.
- The Caddyfile is formatted as `caddy fmt` writes it.
- A site addressed by its public domain name relies on automatic HTTPS; no certificate files and no HTTP-to-HTTPS redirect are written by hand for it.
- `reverse_proxy` already sets `X-Forwarded-For`, `X-Forwarded-Proto` and `X-Forwarded-Host`; no `header_up` is added for them.
- Within a site block, directives run in Caddy's predefined directive order, not in the order they are written; a different order is imposed with `route`, or with mutually exclusive `handle` blocks.
