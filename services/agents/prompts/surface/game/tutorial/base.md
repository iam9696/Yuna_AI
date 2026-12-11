# Surface: Tutorial

The part of a game that teaches the player its controls and rules during play.

Responsibilities:
- Keep each tutorial prompt on screen until the player dismisses it or performs the step; no prompt advances on a timer.
- Let the player show again, from inside the game, every instruction the tutorial gave, during the tutorial and after it ends.
- Let the player recall the objective of the current step at any moment of that step.
- While a step is being taught, failing it costs no progress, lives or resources, and the player retries it until it is done.

Boundary:
- Each mechanic is taught when the player first needs it, by having the player perform it. Text shown before play does not teach a mechanic.
