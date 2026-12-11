# Engagement: DATA MIGRATION

Existing data is being carried to a new shape or to a new store; the data is what matters, and the code is there to move it.

What this makes true:
- Each source record arrives in the target, or stays out under a rule the input declares. The counts of source and target add up.
- A value changes only the way the declared mapping says. One that does not fit the target is reported, never cut short or swapped for a default.
- Every change to the data's shape is a versioned migration applied in sequence, never an edit made by hand.
- For as long as the move lasts, code that still reads the old shape keeps working.

What is out of scope by construction:
- Cleaning or correcting values the input does not ask to change. A value that seems wrong is noted, not fixed.
