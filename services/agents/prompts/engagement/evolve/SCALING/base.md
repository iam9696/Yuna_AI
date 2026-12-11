# Engagement: SCALING

A running system that works is being made to carry more load; what it does stays as it is.

What this makes true:
- Scaling changes capacity, not results: for the same request, the system answers as it did before.
- Each change addresses a bottleneck that a measurement or the input names, toward the capacity target the input declares.
- State that must survive between requests lives in a backing service, never in the memory of a single process.
- Every call to another service has an explicit timeout, and every wait has a bound.

What is out of scope by construction:
- New features, or refactoring the bottleneck does not require. Other weaknesses noticed are reported as evidence.
