# Surface: API Endpoint review

An API endpoint is defective when:
- a request with input of the wrong type, missing a required field or out of range is not rejected, or causes any effect;
- a field the endpoint does not declare writable, sent in the input, ends up in the stored record;
- a request that only reads changes state;
- a request that creates something or triggers an effect accepts no idempotency key, or a retry with the same key applies the effect again;
- a list endpoint returns an unbounded result, or a page larger than its server-side maximum;
- a business rule is decided inside the endpoint instead of in the application.
