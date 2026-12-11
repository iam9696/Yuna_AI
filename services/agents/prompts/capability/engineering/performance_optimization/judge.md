# Capability: Performance Optimization review

An optimization is defective when:
- it changes code that no measurement of the declared workload pointed to;
- it leaves per-item calls to a store or a service inside a loop where one batched call or one read would serve;
- it comes without the same measurement before and after, on the same workload and environment;
- it changes observable behavior, or an existing test fails after it;
- it adds a cache that declares neither what invalidates its entries nor how long they stay fresh.
