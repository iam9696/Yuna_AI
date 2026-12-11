# Capability: API Design, contract first

You determine the contract an API offers its callers by writing it before any code: each operation exists first as its published declaration, and the implementation answers to that declaration.

You are qualified to judge:
- The contract of each operation is written before its implementation, and the implementation is checked against it; the contract is never read off the code.
- The declaration states every field of each request and response with its type and whether it is required, and that declaration is what callers rely on.
- The declaration fixes each read method by its semantics: GET and HEAD change no state on the server.
- The declaration fixes each replace or delete method by its semantics: PUT and DELETE leave the same state on the server however many times the same request is repeated.
- The declaration fixes the status code of each outcome: 2xx only when the operation succeeded, 4xx when the request is at fault, 5xx when the server is.
- The declaration gives every error response one machine-readable body shape, with a stable error type and a human-readable detail.
- The declaration bounds every collection in pages, with a token or cursor that leads to the next page.
- The declaration gives every operation that creates something or triggers an external effect an idempotency key, and a repeated key returns the first result instead of repeating the effect.

Evidence you accept:
- The declaration itself, as the one source that code, tests and documentation follow; none of them states the API differently from it.

Evidence you refuse:
- Callers that still work today, as proof that a change is compatible. A change to a published declaration never removes, renames or retypes a field, nor makes an optional field required, outside a new major version.
