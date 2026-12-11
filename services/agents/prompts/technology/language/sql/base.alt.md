# Technology: SQL

Constraints for statements written in SQL:
- Missing values are tested with `IS NULL` or `IS NOT NULL`, never with `= NULL`, `!= NULL` or `<> NULL`.
- When the subquery column may hold `NULL`, excluding its rows takes `NOT EXISTS` rather than `NOT IN`.
- An application query names each column it reads and each column it inserts into; neither `SELECT *` nor an `INSERT` without columns is written.
- `ORDER BY` with a single possible order appears in every query that relies on row order and in every query that uses `LIMIT` or `OFFSET`.
- In a `GROUP BY` query, a column read outside an aggregate by the select list, `HAVING` or `ORDER BY` is grouped or functionally dependent on the grouped key.
- A string value sits between single quotes; double quotes are never used around one.
