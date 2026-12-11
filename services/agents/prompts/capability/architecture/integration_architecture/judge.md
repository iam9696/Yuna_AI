# Capability: Integration Architecture review

An integration is defective when:
- a call to an external system has no timeout;
- a failed call is retried on a non-idempotent operation, without a bound on attempts, or without exponential backoff and jitter;
- a dependency that keeps failing is still called on every request, or the work has no declared degraded behavior while it fails;
- types or names of an external system are used beyond the boundary that translates them;
- the calls the work makes are not checked against the published contract of the external system;
- an error, empty or slow answer that the external contract declares is left unhandled;
- a call reaches another system without the correlation identifier it received.
