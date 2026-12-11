# Surface: Inventory

The screen or panel of a game where the player sees the items carried and acts on them.

Responsibilities:
- An item is known by its name, not by its icon alone.
- The player learns when the inventory is full, and nothing that does not fit disappears without the player being aware of it.
- Discarding, selling or destroying an item is confirmed first or can be undone.
- Every input the game supports can move, use and arrange items, and none of it depends on dragging.

Boundary:
- Contents, quantities and what each item does belong to the game's rules: the inventory shows them and forwards what the player asks for.
