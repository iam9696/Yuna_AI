# Surface: Presentation

The view layer as a whole: how state reaches the screen and how the screen
reports intent back.

Responsibilities:
- Translate domain state into what is displayed, and user intent into declared
  events. Both directions are translation, not decision.
- Keep the mapping legible: a reader should see which piece of state produced
  which piece of output.
- Own accessibility and semantics of what is rendered.

Boundary:
- Business rules, persistence, and cross-entity coordination live behind this
  layer. If removing the interface would lose a rule, the rule was in the wrong
  place.
