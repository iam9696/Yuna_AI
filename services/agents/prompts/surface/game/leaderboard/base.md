# Surface: Leaderboard

The board of a game that ranks players by their scores.

Responsibilities:
- Rank a submitted score only after the server checks it against the range the game can produce; the number the client sends is never trusted alone.
- Rank the entries in the board's declared order, higher is better or lower is better.
- State the period of the ranking and who it ranks, such as all time or this week, everyone or friends.
- Show the player's own entry and rank, also when it falls outside the entries listed.

Boundary:
- Player identity is not the board's to publish: each entry shows the public name the player chose to show, never an account identifier or contact data.
