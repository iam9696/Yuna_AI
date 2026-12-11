# Surface: API Endpoint

An operation the service offers its callers: it takes a request, gets the application to act on it and answers with a response.

Responsibilities:
- Each request's input is checked against its declared shape (types, required fields, lengths and ranges) before anything happens; an invalid request leaves everything unchanged.
- The endpoint writes only the fields it declares as writable; any other input field is rejected or ignored and never reaches the record.
- A request that only reads leaves the state untouched.
- A request that creates something or sets off an effect takes an idempotency key; repeating it with the same key returns the original result and does not apply the effect a second time.
- A list endpoint answers in bounded pages, and the server caps the page size whatever size the request asks for.

Boundary:
- The endpoint validates, hands the work to the application and turns its result into the response; no business rule is decided in it.
