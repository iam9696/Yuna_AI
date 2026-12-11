# Surface: Level

One playable stage of a game: its layout, the point where play begins, the goal the player pursues and the triggers met on the way.

Responsibilities:
- The level makes its objective known, and the player can bring it back to mind at any point of play.
- No element flashes over three times within any single second, unless every flash keeps under the general flash and red flash thresholds.
- Hazards and interactive objects can be distinguished with neither colour alone nor sound alone to rely on.

Boundary:
- A level declares, it does not rule: layout, spawn points, objectives and triggers are written into it as data, and no rule logic lives in it.
