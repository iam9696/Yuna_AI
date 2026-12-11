# Capability: Business Intelligence review

A report or the data model behind it is defective when:
- a fact table or dataset has measures but no declared grain, or rows that repeat the keys of its grain;
- a semi-additive measure is summed over time, or a ratio, percentage or distinct count is summed or averaged instead of recomputed from its components;
- facts compared or combined in one report use different dimensions, keys or attribute values;
- a metric shown in two reports is computed with a different formula, filter or period in each;
- a dimension attribute that can change does not declare whether its history is kept or overwritten, or a report over past periods reads it against that declaration.
