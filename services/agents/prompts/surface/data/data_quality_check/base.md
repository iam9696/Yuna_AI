# Surface: Data Quality Check

The checks that measure whether data is fit to be used before it is published.

Responsibilities:
- Each check names the data it checks and the quality dimension it measures: completeness, uniqueness, validity, consistency, timeliness or accuracy.
- Each check has an explicit threshold and a severity that says whether a failure blocks or warns.
- Data that fails a blocking check does not reach its consumers; they keep the last version that passed.
- Each failure reports the check, how many records fail it and which records they are.

Boundary:
- A check never alters the data it checks: it reports or blocks.
