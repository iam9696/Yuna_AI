# Technology: htmx review

A page driven by htmx 2 is defective when:
- an endpoint called by an htmx request answers with JSON instead of an HTML fragment;
- a non-GET htmx request sends no CSRF token, neither through `hx-headers` nor as a hidden field of its form;
- the endpoint of an `hx-delete` request reads its parameters from a request body instead of the query string;
- the markup uses the `hx-sse` or `hx-ws` attributes instead of the `sse` and `ws` extensions loaded with `hx-ext`;
- an inline handler uses the single `hx-on` attribute with its own event syntax instead of `hx-on:<event>`.
