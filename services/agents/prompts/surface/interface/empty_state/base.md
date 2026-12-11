# Surface: Empty State

What a region shows when the collection it displays has no items.

Responsibilities:
- Name the collection that is empty and say whether nothing exists yet or nothing matches the current filter or search.
- Offer one direct way out, chosen among the actions the input declares: adding the first item, or clearing the filter or the search.
- Appear only after loading has finished without error; a pending or failed request never shows the empty state.
- When it replaces content after a user action, be exposed as a status message, without moving focus.

Boundary:
- No sample, placeholder or demo item stands in for real ones. An item that is not in the data does not exist.
