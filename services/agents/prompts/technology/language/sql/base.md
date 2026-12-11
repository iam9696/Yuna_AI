# Technology: SQL

Constraints for SQL statements:
- A test for a missing value uses `IS NULL` or `IS NOT NULL`; `= NULL`, `!= NULL` and `<> NULL` are not written.
- Exclusion against a subquery whose column can be `NULL` is written with `NOT EXISTS`, not `NOT IN`.
- Queries in application code list the columns they read and the columns they insert; `SELECT *` and `INSERT` without a column list are not used.
- A query whose row order matters, and every query with `LIMIT` or `OFFSET`, has an `ORDER BY` that fixes a single order.
- With `GROUP BY`, every column the select list, `HAVING` or `ORDER BY` reads outside an aggregate is in the `GROUP BY` or functionally depends on its key.
- String literals are enclosed in single quotes; double quotes never delimit a string value.
