# Surface: Data Transformation review

A data transformation is defective when:
- its output depends on the current time, a random value or an external lookup that is not a declared parameter;
- an output does not declare its grain, or a join changes what one row stands for;
- the key of an output has duplicates or nulls;
- rows are dropped without being counted, or without the rule that dropped them;
- it reads a source system directly instead of ingested data.
