# Surface: Data Schema

The declared shape of the stored data: its kinds of record, their fields and the rules linking them.

Responsibilities:
- Each kind of record carries a primary key that identifies every record of it.
- Types, required fields, uniqueness and references between records are constraints declared in the schema, not checks left only to application code.
- Money is stored as an exact decimal or as an integer count of the minor unit, never in binary floating point.
- The schema changes only through new migrations run in sequence; once a migration has been applied it is never modified.

Boundary:
- Renaming or removing follows expand and contract: the new form is added first, readers and data move over to it, and a later change takes the old form away.
