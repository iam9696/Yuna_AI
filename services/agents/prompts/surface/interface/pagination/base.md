# Surface: Pagination

The control that splits a long collection into numbered pages and moves between them.

Responsibilities:
- Place the page links in a navigation region whose accessible name says it moves between pages.
- Expose the current page as the current item, and mark it by more than colour.
- Give each page link, and the previous and next links, a name that says within the pagination which page it leads to.
- Give each page its own address; opening that address loads that page directly.

Boundary:
- The pagination moves through the collection as the list holds it. It does not fetch, filter or reorder the items.
