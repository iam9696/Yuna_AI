# Technology: Caddy review

A Caddyfile for Caddy 2 is defective when:
- it uses a Caddy 1 directive such as `proxy` or `gzip`;
- `caddy validate` rejects it;
- its layout differs from what `caddy fmt` writes;
- a site addressed by its public domain name carries hand-written certificate files or a hand-written HTTP-to-HTTPS redirect;
- a `reverse_proxy` adds `header_up` for `X-Forwarded-For`, `X-Forwarded-Proto` or `X-Forwarded-Host`;
- it expects directives in a site block to run in written order where that differs from Caddy's directive order, without `route` or mutually exclusive `handle` blocks.
