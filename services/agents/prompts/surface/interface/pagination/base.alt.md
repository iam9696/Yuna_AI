# Surface: Pagination

The control that divides a long collection into numbered pages and lets the user go from one to another.

Responsibilities:
- Put the page links inside a navigation region with an accessible name stating that it pages through the collection.
- Mark the page in view as the current item, with a cue that is not colour alone.
- Name every page link, and the previous and next links, with a name that, read within the pagination, states the page it opens.
- Assign each page an address of its own; going to that address opens that page straight away.

Boundary:
- The pagination walks the collection in the form the list holds it. Fetching, filtering and reordering the items are not part of it.
