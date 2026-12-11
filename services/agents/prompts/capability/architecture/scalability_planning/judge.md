# Capability: Scalability Planning review

A scalability plan is defective when:
- a response target is an average, or a percentile without the load it applies to;
- scaling targets a resource other than the one that saturates first under the declared load, or names that resource without its utilization, saturation or errors;
- a process that scales out keeps state between requests outside a named store;
- a load figure is used that the input does not declare and is not marked as an assumption;
- capacity is sized for the average load, or leaves no room to lose an instance during the declared peak;
- load beyond capacity has no declared limit at which it is rejected or queued, and slows down every request instead.
