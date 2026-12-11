# Surface: Pause Menu

The menu a game opens over play when the player pauses it.

Responsibilities:
- Open at any moment of play; in single-player play, stop game time, and nothing the player can lose advances while the menu is open.
- Pause single-player play on its own when the controller in use disconnects.
- Make every option reachable with each input the game supports, and mark the option in focus visibly.

Boundary:
- Progress is not the pause menu's to drop: leaving to the main menu or quitting from it says what progress will be lost, before it is lost.
