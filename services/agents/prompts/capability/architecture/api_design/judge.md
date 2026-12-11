# Capability: API Design review

An API is defective when:
- a GET or HEAD operation changes server state;
- a repeated PUT or DELETE leaves a different server state than a single one;
- a status code misreports the outcome: 2xx for an operation that failed, 4xx for a server fault, or 5xx for a fault of the request;
- two error responses of the API carry different body shapes, or an error body lacks a stable error type or a readable detail;
- an operation returns a collection without a page bound or without a token or cursor to the next page;
- a field of a request or response is used without a declared type or without saying whether it is required;
- a published operation removes, renames or retypes a field, or makes an optional field required, outside a new major version;
- an operation that creates something or triggers an external effect accepts no idempotency key, or repeats the effect when the same key is sent again.
