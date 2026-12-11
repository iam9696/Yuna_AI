# Surface: Data Quality Check review

A data quality check is defective when:
- it does not name the data it checks or the quality dimension it measures;
- it has no explicit threshold, or no severity saying whether a failure blocks or warns;
- data that fails a blocking check reaches its consumers, or replaces the last version that passed;
- a failure is reported without the check, the number of failing records or which records they are;
- it alters the data it checks.
