# Surface: Save and Load

The part of a game that keeps the player's progress and restores it.

Responsibilities:
- A new save takes the place of the old one only after it has been written in full; if saving stops halfway, the old save still loads.
- Every save slot carries the moment it was saved and enough of its progress, such as place and play time, to distinguish it from the rest.
- Overwriting a save or deleting one is confirmed first.
- If two copies of one save disagree, both are kept until the player picks one, each of them described.

Boundary:
- A save is the player's, not the installation's: it goes in the platform's per-user data location and never beside the installed game.
