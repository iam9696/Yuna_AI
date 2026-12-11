# Surface: Pause Menu

The menu that a game brings up over play when the player pauses.

Responsibilities:
- The menu can be opened at any point of play; in single-player play, game time halts and nothing the player stands to lose moves on while it is open.
- When the controller in use disconnects, single-player play pauses by itself.
- Each input the game supports reaches every option, and the focused option is clearly marked on screen.

Boundary:
- The pause menu does not throw progress away: before leaving to the main menu or quitting from it, the player is told what progress will be lost.
