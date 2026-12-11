# Surface: Detail Screen

A mobile screen that shows one item, opened from a list, a link or a search, with the actions on that item.

Responsibilities:
- Every image that carries information has a text alternative the screen reader announces; decorative images are hidden from it.
- Text follows the system text-size setting at every size it offers, with no text cut off or overlapping.
- A destructive action on the item, such as deleting or cancelling it, asks for confirmation or can be undone.

Boundary:
- The screen receives the item's identifier, not the item, and loads the item itself; it opens the same from a list, a link or a restored session.
