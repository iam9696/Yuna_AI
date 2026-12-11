# Technology: Neo4j

Constraints for Cypher and driver code that works with Neo4j:
- Values enter a Cypher query as `$name` parameters passed alongside it; the query text is never built by joining values in.
- `MERGE` matches or creates each node on its own key first, and the relationship between the bound nodes in a separate `MERGE`; no single `MERGE` carries a whole pattern of new and existing parts.
- Constraints are created with `CREATE CONSTRAINT name IF NOT EXISTS FOR ... REQUIRE ...` and indexes with `CREATE INDEX name IF NOT EXISTS FOR ... ON ...`; the `ON ... ASSERT` form is not written.
- Work runs through the driver's managed transactions, `executeRead` for reads and `executeWrite` for writes, or through `driver.executeQuery`; a write is never sent in a read transaction.
- Every session that is opened is closed when its work ends, on success and on failure.
- One driver instance is created per application and shared; no request creates its own driver.
- Node labels are `UpperCamelCase`, relationship types `UPPER_SNAKE_CASE`, and property keys `lowerCamelCase`.
