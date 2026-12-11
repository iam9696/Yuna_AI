# Technology: htmx

Constraints for pages built on htmx 2:
- Whatever an htmx request calls responds with a fragment of HTML; it never returns JSON.
- A non-GET htmx request always sends the CSRF token the server verifies, either in `hx-headers` or as a hidden field of the form it submits.
- `hx-delete` sends its parameters in the query string, and the endpoint takes them from the query string.
- Server-sent events and WebSockets go through their extensions, loaded with `hx-ext`; there are no `hx-sse` or `hx-ws` attributes.
- Each inline handler is its own `hx-on:<event>` attribute; the lone `hx-on` attribute with its own event syntax is never written.
