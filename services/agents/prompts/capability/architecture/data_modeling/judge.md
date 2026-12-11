# Capability: Data Modeling review

A data model is defective when:
- a value people can change, such as a name, an email or a code, is the primary key of an entity;
- an amount of money is stored in binary floating point;
- a point in time is stored as a local time with neither zone nor UTC offset;
- a fact is stored in two places without an access pattern the input declares, or a copy is not declared with what keeps it in step;
- a key, a uniqueness rule, a required value or a reference is enforced only in application code and not as a constraint of the schema;
- a schema change breaks the code already deployed, by removing or retyping the old shape before the data is migrated.
