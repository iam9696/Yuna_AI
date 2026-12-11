# Engagement: DATA MIGRATION

Data that already exists is being moved to a new shape or a new store; the data is the asset, and the code serves the move.

What this makes true:
- Every source record ends in the target, or is left out by a rule the input declares. Source and target counts reconcile.
- Values change only as the declared mapping says. A value that does not fit the target is reported, never truncated or replaced by a default.
- Each change to the shape of the data is a versioned migration, applied in order, never a manual edit.
- While the move lasts, code still reading the old shape keeps working.

What is out of scope by construction:
- Cleaning or correcting data values the input does not ask to change. A value that looks wrong is recorded, not fixed.
