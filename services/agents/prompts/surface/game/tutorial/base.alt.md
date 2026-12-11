# Surface: Tutorial

The region of a game where the player learns its controls and rules while playing.

Responsibilities:
- A tutorial prompt stays visible until the player closes it or completes the step; a timer never moves it on.
- Every instruction the tutorial gave can be brought back from inside the game, while the tutorial runs and once it is over.
- The objective of the step in progress can be recalled whenever the player asks for it during that step.
- Failing a step that is being taught takes away no progress, lives or resources; the player tries it again until it is done.

Boundary:
- A mechanic is taught at the moment the player first needs it, through the player doing it. A screen of text before play is not how a mechanic is taught.
