# Capability: Secure Coding review

Code that handles untrusted input is defective when:
- input is concatenated into a query, a shell command or a file path instead of passed as a parameter;
- untrusted data is written into HTML, an attribute, a URL or a script without encoding for that context;
- untrusted data reaches eval, dynamic code construction or the deserialization of arbitrary types;
- a server-side request goes to a URL from input without checking it against an allow-list of destinations;
- input is used without validation on the server against an allow-list of type, length and format, or is validated only in the client;
- a dependency has a known vulnerability at the version in use;
- an error shown to the user carries a stack trace, a query or an internal detail.
