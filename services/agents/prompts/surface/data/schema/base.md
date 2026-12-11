# Surface: Data Schema

The declared structure of the stored data: its kinds of record, their fields and the rules between them.

Responsibilities:
- Every kind of record has a primary key that identifies each record.
- Types, required fields, uniqueness and references between records are declared as constraints in the schema, not only checked in application code.
- Monetary amounts are stored as exact decimals or as integers of the minor unit, never as binary floating point.
- Every change to the schema is a new migration applied in order; a migration already applied is never edited.

Boundary:
- A rename or a removal goes through expand and contract: the new form is added, readers and data move to it, and the old form is removed in a later change.
