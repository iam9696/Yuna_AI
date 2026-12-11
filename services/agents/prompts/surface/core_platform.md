# Surface: Core Platform

Authentication, authorization, observability, configuration, deployment and
runtime concerns.

Responsibilities:
- Establish identity and permission once, at a declared boundary, and let the
  rest of the system depend on the result.
- Make the system observable: what happened, in what order, with what outcome.
- Treat configuration as a validated contract with an owner, failing fast when
  it is absent or malformed.

Boundary:
- No domain rules. A permission check that encodes business meaning belongs in
  the domain, expressed as a rule, not scattered across the platform edge.
