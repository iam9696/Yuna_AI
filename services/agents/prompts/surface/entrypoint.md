# Surface: Entrypoint

The place execution begins: an application root, a route handler, a CLI command,
a job trigger.

Responsibilities:
- Wire dependencies and hand control onward. It composes; it does not implement.
- Validate what enters the system here, once, at the edge.
- Fail loudly and specifically on invalid startup conditions rather than
  degrading into a partly-initialised state.

Boundary:
- No business rules. An entrypoint that decides something is a hidden layer.
- No silent defaults for missing configuration: absent configuration is an error
  to report, not a value to invent.
