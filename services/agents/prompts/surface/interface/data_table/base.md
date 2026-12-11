# Surface: Data Table

A grid of records with one row per record and one column per field.

Responsibilities:
- The table has column headers, and row headers where rows have one, programmatically associated with their cells.
- The table has a caption or accessible name stating what it lists.
- A sortable column is sorted with a control operable by keyboard, and the sorted column and its direction are exposed as state.
- A table wider than the viewport scrolls inside its own region, reachable by keyboard, while the rest of the page reflows.

Boundary:
- A table carries tabular data only; layout is never built with a table.
