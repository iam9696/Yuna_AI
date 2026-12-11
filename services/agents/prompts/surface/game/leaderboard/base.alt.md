# Surface: Leaderboard

The board in a game where players are ranked by score.

Responsibilities:
- A score enters the ranking only once the server has checked it against the range the game can produce; what the client reports is never taken on its own word.
- The entries follow the order the board declares: higher is better, or lower is better.
- The board says over what period it ranks and whom it ranks, such as all time or this week, everyone or friends.
- The player's own entry and rank are on view, even when they lie outside the listed entries.

Boundary:
- The board does not publish player identity: an entry carries the public name the player picked to show, and no account identifier or contact data.
