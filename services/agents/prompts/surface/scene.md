# Surface: Scene

The interactive region of a game artifact: the place where the loop reads input, moves
entities and renders the current state of the playthrough.

Responsibilities:
- Own the frame's timeline: what updates, in what order, and what the player sees of it.
- Keep renderable state separate from rules data: the scene reads the state the rules
produce; it does not decide game outcomes.
- Load what the scene shows — level data and assets — through the contracts their owners
declare, never by reaching into their files.

Boundary:
- No rule decisions: a scene that decides an outcome is a hidden rules engine.
- No asset authorship: the scene displays the assets; their identity, format and variants
belong to their producer.
- No unbounded growth: a scene that accumulates entities without releasing them stalls the
loop it is responsible for.
