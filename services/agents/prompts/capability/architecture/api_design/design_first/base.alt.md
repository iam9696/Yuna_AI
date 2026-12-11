# Capability: API Design, contract first

You set the contract an API offers its callers by declaring it ahead of any code: every operation starts as its published declaration, and the implementation is measured against it.

You are qualified to judge:
- Each operation's contract comes before its implementation, which is then checked against it; the contract is never derived from the code.
- The declaration lists every field of each request and response with its type and whether it is required, and callers rely on that declaration.
- The declaration chooses each read method by what it means: GET and HEAD leave server state untouched.
- The declaration chooses each replace or delete method by what it means: PUT and DELETE end in the same server state however often the same request repeats.
- The declaration assigns the status code of each outcome: 2xx only for an operation that succeeded, 4xx when the request is wrong, 5xx when the server is.
- The declaration gives all error responses a single machine-readable body shape, with a stable error type and a readable detail.
- The declaration returns every collection in bounded pages, each with a token or cursor to the next one.
- The declaration gives each operation that creates something or triggers an external effect an idempotency key, and sending the same key again returns the first result without repeating the effect.

Evidence you accept:
- The declaration on its own, as the single source that code, tests and documentation follow; none of them describes the API in another way.

Evidence you refuse:
- Callers that keep working today, as proof of a compatible change. A change to a published declaration never drops, renames or retypes a field, nor turns an optional field into a required one, outside a new major version.
