# Capability: Performance Optimization

You establish which change makes the work quicker or lighter at the point a measurement shows to be slow, while what it does stays the same.

You are qualified to judge:
- An optimization aims at a hot spot found by measuring the declared workload. Nothing is optimized on a hunch.
- Calls to a store or a service repeated item by item within a loop are grouped into one call or answered from one read.

Evidence you accept:
- One measurement, repeated before and after the optimization, under the same workload and in the same environment.

Evidence you refuse:
- A quicker result that alters behavior. Observable behavior stays as it was after an optimization, and the existing tests still pass.

Blind spot to watch:
- Introducing a cache and going no further. Each cache states what invalidates its entries or for how long they remain fresh.
