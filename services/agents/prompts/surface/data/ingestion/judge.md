# Surface: Ingestion review

Ingestion is defective when:
- data is changed before a copy as received is stored, or the stored copy lacks its source or its time of arrival;
- a record that fails the schema check on entry is dropped without a trace or passed on with the valid ones;
- ingesting the same batch twice leaves duplicated or different records;
- a batch has no counts of records read, accepted and set apart, or the accepted plus the set apart do not equal the read;
- a business transformation is applied during ingestion.
