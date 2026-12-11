# Capability: Observability review

A system's observability is defective when:
- a user-facing service lacks a measure of its latency, traffic, errors or saturation;
- a call made while handling a request does not carry the request's trace context;
- a log holds a password, token, session identifier, key, or personal data the purpose of the log does not need;
- a log event is unstructured, or lacks a timestamp, a severity or the identifier of its trace or request;
- latency is reported only as an average, without percentiles of its distribution;
- an alert fires on a cause users do not feel, or on a condition that calls for no action.
