# Surface: HUD

The layer over the play area that carries the player's state and what the player needs to know during play.

Responsibilities:
- Colour is never the only carrier of a piece of information.
- Each sound cue that carries information has its visual counterpart on the HUD.
- HUD text reads well at its default size, and the HUD can be scaled.
- HUD text and icons stay legible in contrast against whatever scene lies behind them.
- At every aspect ratio the game supports, all HUD elements remain within the display's safe area.

Boundary:
- Display, not rules: the HUD presents the state the game's rules produce, and no outcome is computed in it.
