# Technology: Nginx

Constraints for configuration served by nginx:
- `nginx -t` accepts the configuration.
- When `proxy_pass` carries a URI part, a lone `/` included, it substitutes the part of the request URI matched by the `location`; when it carries none, the request URI goes through as received. Every `proxy_pass` targets the path the upstream serves.
- Every proxied location forwards the original host, the client address and the scheme: `proxy_set_header Host $host`, `X-Forwarded-For $proxy_add_x_forwarded_for` and `X-Forwarded-Proto $scheme`.
- A level inherits `add_header` and `proxy_set_header` from the outer level only while it declares none of that directive itself; once a block declares one, it restates every outer one it needs.
- `add_header … always` adds a header that error responses must carry as well.
- A WebSocket location sets `proxy_http_version 1.1` and forwards the `Upgrade` and `Connection` headers through `proxy_set_header`.
