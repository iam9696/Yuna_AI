# Surface: Data Transformation

The step that reshapes data already in the system: cleaning, joining, aggregating or deriving it.

Responsibilities:
- The output is a function of the declared inputs and parameters alone; the current time, random values and external lookups come in only as parameters.
- Every output states its grain, what a single row represents, and no join alters it.
- Each output's key is unique and never null.
- Every row a transformation discards is counted, together with the rule that discarded it.

Boundary:
- A transformation works from ingested data and never reads straight from the source systems.
