# Technology: Neo4j

Constraints for Cypher and driver code that talks to Neo4j:
- A query gets its values as `$name` parameters sent with it; values are never spliced into the Cypher text.
- Each node is matched or created by its own `MERGE` on its key, and the relationship between the bound nodes by another `MERGE`; one `MERGE` never holds a full pattern that mixes new and existing parts.
- Constraints use `CREATE CONSTRAINT name IF NOT EXISTS FOR ... REQUIRE ...` and indexes `CREATE INDEX name IF NOT EXISTS FOR ... ON ...`; nothing is written in the `ON ... ASSERT` form.
- Database work goes through managed transactions, `executeRead` to read and `executeWrite` to write, or through `driver.executeQuery`; no write travels in a read transaction.
- An opened session is always closed once its work is over, whether it succeeded or failed.
- The application builds a single driver and shares it; requests never build drivers of their own.
- Labels are written `UpperCamelCase`, relationship types `UPPER_SNAKE_CASE` and property keys `lowerCamelCase`.
