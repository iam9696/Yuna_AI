# Surface: Level

A playable stage of a game: its layout, where play starts, what the player must do and what triggers along the way.

Responsibilities:
- State the level's objective, and let the player recall it at any moment while playing.
- Flash nothing more than three times in any one-second period, unless the flashes stay under the general flash and red flash thresholds.
- Make hazards and interactive objects distinguishable without relying on colour alone or on sound alone.

Boundary:
- The level is data, not rules: its layout, spawn points, objectives and triggers are declared in it, and it holds no rule logic.
