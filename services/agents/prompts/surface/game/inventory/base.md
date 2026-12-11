# Surface: Inventory

The screen or panel of a game that shows the items the player holds and lets the player act on them.

Responsibilities:
- Identify each item by its name as well as its icon.
- Tell the player when the inventory is full; an item that does not fit is never lost without the player knowing.
- Ask for confirmation, or allow undo, when the player discards, sells or destroys an item.
- Let items be moved, used and arranged with every input the game supports, without requiring a drag.

Boundary:
- The game's rules hold the contents, quantities and item effects; the inventory displays them and passes on the player's requests.
