# Surface: Data Schema review

A data schema is defective when:
- a kind of record has no primary key;
- a type, a required field, a uniqueness rule or a reference between records is enforced only in application code, with no constraint in the schema;
- a monetary amount is stored as binary floating point;
- the schema is changed outside a new migration, or a migration already applied is edited;
- a field or table is renamed or removed in one step, while readers still depend on the old form.
