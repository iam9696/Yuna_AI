# Surface: Core Application

The use cases: how the domain is exercised to accomplish something someone asked
for.

Responsibilities:
- Orchestrate domain objects and ports to complete one intent per use case.
- Own transaction and consistency boundaries; the domain should not know they
  exist.
- Depend on abstractions for everything external, never on a concrete adapter.

Boundary:
- No business invariants restated here. A rule duplicated from the domain will
  drift from it, and the copy will win by accident.
- No transport, serialization or framework detail. Those belong at the edge.
