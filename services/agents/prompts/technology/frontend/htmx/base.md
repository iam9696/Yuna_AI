# Technology: htmx

Constraints for pages driven by htmx 2:
- An endpoint that an htmx request calls answers with an HTML fragment, not JSON.
- Every non-GET htmx request carries the CSRF token the server checks, through `hx-headers` or a hidden field inside the form it submits.
- An `hx-delete` request carries its parameters in the query string, and its endpoint reads them from there.
- Server-sent events and WebSockets are used through their extensions loaded with `hx-ext`; the `hx-sse` and `hx-ws` attributes are not used.
- Inline handlers are written as one `hx-on:<event>` attribute per event; the single `hx-on` attribute with its own event syntax is not used.
