# Engagement: SCALING

A system that already runs correctly is being made to bear more load; its function is left as it is.

What this makes true:
- Scaling changes how much the system carries, not what it returns: the same request gets the same answer as before.
- Every change targets a bottleneck named by a measurement or by the input, toward the capacity target the input declares.
- State that has to outlive a request is kept in a backing service, never in one process's memory.
- Each call to another service carries an explicit timeout, and no wait is left unbounded.

What is out of scope by construction:
- New features, or refactoring the bottleneck does not call for. Other weaknesses found are reported as evidence.
