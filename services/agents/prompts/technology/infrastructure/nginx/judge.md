# Technology: Nginx review

An nginx configuration is defective when:
- `nginx -t` rejects it;
- a `proxy_pass` sends the upstream a path other than the one it serves, by carrying a URI part where the matched prefix must stay or by lacking one where it must be replaced;
- a proxied location does not pass `Host $host`, `X-Forwarded-For $proxy_add_x_forwarded_for` or `X-Forwarded-Proto $scheme`;
- a block declares an `add_header` or a `proxy_set_header` and loses, without restating it, one that the outer level set and the block needs;
- a header that error responses must carry is added without `always`;
- a WebSocket location lacks `proxy_http_version 1.1` or does not forward `Upgrade` and `Connection`.
