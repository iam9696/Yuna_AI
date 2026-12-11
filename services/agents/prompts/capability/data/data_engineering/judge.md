# Capability: Data Engineering review

A data pipeline is defective when:
- running a step again for the same input interval changes its output, or the step appends to the interval's partition instead of replacing it;
- a backfill runs a transformation different from the scheduled run;
- input that can arrive more than once is counted or aggregated without deduplication by a stable record key;
- raw input is modified or not kept, or a derived table cannot be rebuilt from it;
- a record that fails the declared schema is coerced into shape or dropped without being set aside with its reason;
- an aggregation over time groups by processing time instead of event time, or late records have no declared handling.
