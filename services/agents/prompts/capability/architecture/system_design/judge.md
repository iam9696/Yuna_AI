# Capability: System Design review

A system design is defective when:
- a required quality is stated without a stimulus, a response or a measure;
- a component reaches the data of another component without going through its declared interface;
- the dependencies between components form a cycle, or a stable component depends on a less stable one;
- a significant decision is not recorded with its context, the options considered and its consequences;
- a component serves no declared scenario or requirement;
- a boundary crossed over a network does not declare what happens when the other side is slow, unreachable or answers twice.
