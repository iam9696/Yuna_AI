# Technology: PostgreSQL review

Schemas and statements that run on PostgreSQL are defective when:
- an identifier is created inside double quotes or with uppercase letters;
- a column that records a point in time is `timestamp` without time zone;
- a generated integer key is declared `serial`, `bigserial` or `smallserial`;
- an `INSERT ... ON CONFLICT` names a target that no unique index or constraint covers exactly;
- a foreign key whose referenced rows are deleted or updated has no index on its referencing columns;
- JSON data sits in a `json` column without a need to keep its exact text, key order or duplicate keys.
