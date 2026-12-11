# Capability: Authentication and Authorization review

Authentication and authorization are defective when:
- an operation or route is reachable without a rule that grants access to it;
- the session identifier survives login unchanged, stays valid after logout or never expires, or its cookie lacks HttpOnly, Secure or SameSite;
- a password is stored in clear, encrypted, or hashed without salt or with an algorithm not built for passwords;
- a failed login answers differently for an existing and a missing account, or repeated attempts are never throttled;
- a request to a protected operation is not authorized on the server, or a control hidden in the interface stands in for authorization;
- the identity or role of a request is read from a value the client sends;
- a request that reaches an object by its identifier is not checked against that object's owner or permissions.
