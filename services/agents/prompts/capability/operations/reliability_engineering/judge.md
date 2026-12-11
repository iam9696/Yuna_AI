# Capability: Reliability Engineering review

A service's reliability design is defective when:
- a user-facing service has no declared service level objective, or its objective rests on an indicator nobody measures;
- releases that put reliability at risk continue after the error budget is spent;
- a call between services has no timeout, retries without a limit, or retries without exponential backoff and jitter;
- a component on the critical path stops the service when one of its instances is lost;
- a service level objective is 100%;
- under overload the service fails as a whole instead of shedding or degrading work.
