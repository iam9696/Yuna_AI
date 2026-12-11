# Technology: Neo4j review

Cypher and driver code for Neo4j is defective when:
- a value is joined into the query text instead of passed as a `$name` parameter;
- one `MERGE` carries a whole pattern of new and existing nodes and relationships instead of merging each node and then the relationship;
- a constraint or an index is created with the `ON ... ASSERT` form;
- work bypasses managed transactions and `driver.executeQuery`, or a write is sent in a read transaction;
- a session is left open after its work ends, on success or on failure;
- a driver is created per request instead of once per application;
- a label, relationship type or property key breaks the `UpperCamelCase`, `UPPER_SNAKE_CASE`, `lowerCamelCase` convention.
