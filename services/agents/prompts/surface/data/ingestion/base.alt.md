# Surface: Ingestion

The way in for data arriving from outside sources.

Responsibilities:
- Data is kept exactly as it arrived, ahead of any change, along with where it came from and when it arrived.
- On entry every record is checked against the expected schema; one that fails is put aside with its reason, never discarded and never let through.
- A batch ingested twice leaves exactly the records a single ingestion would.
- For every batch the counts of records read, accepted and put aside are recorded, and accepted plus put aside add up to read.

Boundary:
- Ingestion takes in, checks and stores the data; no business transformation happens in it.
