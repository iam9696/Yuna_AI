# Surface: Ingestion

The entry through which data from outside sources comes into the system.

Responsibilities:
- Data is stored as received, before any change, together with its source and its time of arrival.
- Each record is checked against the expected schema on entry; a record that fails is set apart with its reason, neither dropped nor passed on.
- Ingesting the same batch twice leaves the same records as ingesting it once.
- Each batch records how many records were read, accepted and set apart, and the accepted plus the set apart equal the read.

Boundary:
- Ingestion receives, checks and stores data; it applies no business transformation to it.
