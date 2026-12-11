# Surface: Detail Screen

A mobile screen devoted to a single item, reached from a list, a link or a search, with the actions that apply to it.

Responsibilities:
- An image that conveys information has a text alternative announced by the screen reader; a decorative image stays out of its reach.
- Text grows and shrinks with the system text-size setting across all its sizes, and no text is clipped or overlaps.
- Deleting, cancelling or any other destructive action on the item is confirmed first or can be reversed.

Boundary:
- The screen gets the identifier of the item, never the item itself, and loads the item on its own; it opens identically from a list, a link or a restored session.
