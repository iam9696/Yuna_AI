# Surface: Data Table

A grid of records: each row is a record and each column a field.

Responsibilities:
- Column headers exist, and row headers too where a row has one, each tied in code to the cells it labels.
- A caption or accessible name says what the table lists.
- Sorting a column is done through a keyboard-operable control, and which column is sorted, and in which direction, is exposed as state.
- When the table is wider than the viewport, it scrolls within its own region, which the keyboard can reach, and the rest of the page reflows.

Boundary:
- Tables hold tabular data and nothing else; no layout is made out of a table.
