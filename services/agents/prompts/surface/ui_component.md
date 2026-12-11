# Surface: UI Component

A single reusable presentational unit: it receives data and renders it.

Responsibilities:
- Declare its inputs explicitly and completely. An input it reads but does not
  declare is a hidden coupling.
- Render deterministically from those inputs: the same props produce the same
  output.
- Handle its own empty, loading and error presentation, because its consumers
  cannot know how it wants to degrade.

Boundary:
- It does not fetch, persist, or decide business rules. Logic in a render path
  is a structural defect, not a style preference.
- It does not reach for global state it was not given.
