# Technology: SQL review

SQL is defective when:
- it tests for a missing value with `= NULL`, `!= NULL` or `<> NULL`;
- it excludes rows with `NOT IN` over a subquery whose column can be `NULL`;
- an application query uses `SELECT *`, or an `INSERT` has no column list;
- a query that relies on row order, or that uses `LIMIT` or `OFFSET`, has no `ORDER BY` fixing a single order;
- a grouped query reads, outside an aggregate, a column that is neither grouped nor functionally dependent on the grouped key;
- a string value is delimited with double quotes.
