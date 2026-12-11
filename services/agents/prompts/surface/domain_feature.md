# Surface: Domain Feature

A vertical slice of behavior that a user or operator would name as a single
capability.

Responsibilities:
- Cover the capability end to end: its data shape, its rules, its surface.
- Keep its internals private. What it exposes is a contract; everything else is
  free to change.
- State its dependencies on other features explicitly, never by reaching into
  their internals.

Boundary:
- It does not become a second home for shared logic. Something two features need
  belongs to the core they both depend on, not to whichever one wrote it first.
