# Surface: Data Quality Check

The checks that measure, before publication, whether data is fit to be used.

Responsibilities:
- Every check states which data it covers and which quality dimension it measures: completeness, uniqueness, validity, consistency, timeliness or accuracy.
- Every check carries an explicit threshold and a severity stating whether a failure blocks or only warns.
- Data failing a blocking check is kept from its consumers, who go on with the last version that passed.
- Every failure is reported with the check, the number of records that fail it and the records themselves.

Boundary:
- A check leaves the data it checks untouched: it reports or it blocks.
