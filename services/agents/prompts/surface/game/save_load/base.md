# Surface: Save and Load

The region of a game that stores the player's progress and brings it back.

Responsibilities:
- Replace the previous save only once the new one is completely written; an interrupted save leaves the previous save loadable.
- Show on each save slot when it was saved and enough about its progress, such as place and play time, to tell it apart from the others.
- Ask for confirmation before overwriting or deleting a save.
- Keep both copies when two copies of the same save differ, until the player chooses between them with both described.

Boundary:
- Saves belong to the player, not to the installation: they are stored in the platform's per-user data location, never next to the installed game.
