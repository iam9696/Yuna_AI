# Technology: Nginx

Constraints for an nginx configuration:
- The configuration passes `nginx -t`.
- A `proxy_pass` with a URI part, even a single `/`, replaces the part of the request URI that the `location` matched; a `proxy_pass` without one passes the request URI unchanged. Each `proxy_pass` is written for the path the upstream expects.
- A proxied location passes the original host, the client address and the scheme: `proxy_set_header Host $host`, `X-Forwarded-For $proxy_add_x_forwarded_for` and `X-Forwarded-Proto $scheme`.
- `add_header` and `proxy_set_header` are inherited from the outer level only when the current level declares none of the same directive; a block that declares one repeats every outer one it must keep.
- A header that must also reach error responses is added with `add_header … always`.
- A location that proxies WebSocket sets `proxy_http_version 1.1` and passes the `Upgrade` and `Connection` headers with `proxy_set_header`.
