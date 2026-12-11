# Capability: Performance Testing review

The work is defective when:
- The load model leaves request arrivals and client concurrency indistinguishable.
- The load generator limits the offered workload without that limitation being accounted for.
- Performance results omit failed or timed-out attempts.
- A lightly loaded functional check is presented as proof of target-load capacity.
