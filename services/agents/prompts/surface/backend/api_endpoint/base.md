# Surface: API Endpoint

An operation the service exposes to its callers: it receives a request, has the application act on it and returns a response.

Responsibilities:
- The input of each request is validated against its declared shape (types, required fields, lengths and ranges) before any effect; an invalid request changes nothing.
- Only the fields the endpoint declares writable are written; any other field in the input is rejected or ignored, never bound to the record.
- A request that only reads changes no state.
- A request that creates something or triggers an effect accepts an idempotency key; a retry with the same key returns the first result without applying the effect again.
- A list endpoint returns bounded pages, with a maximum page size enforced on the server whatever the request asks for.

Boundary:
- The endpoint validates, calls the application and maps the result to the response; it decides no business rule itself.
