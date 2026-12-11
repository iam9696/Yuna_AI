# Surface: Data Transformation

The step that turns data already in the system into a new shape: cleaned, joined, aggregated or derived.

Responsibilities:
- The output depends only on the declared inputs and parameters; the current time, random values and external lookups enter only as parameters.
- Each output declares its grain, what one row stands for, and no join changes it.
- The key of each output is unique and never null.
- The rows a transformation drops are counted, each with the rule that dropped it.

Boundary:
- A transformation reads ingested data; it never reads the source systems directly.
