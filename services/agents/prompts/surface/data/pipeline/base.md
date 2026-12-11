# Surface: Data Pipeline

The chain of stages that turns input data into the outputs others consume.

Responsibilities:
- Each stage declares the inputs it reads and the outputs it writes; the order of the stages follows from those dependencies.
- Rerunning a stage for the same period replaces its output for that period and never appends to it.
- A stage's output becomes visible only when complete: consumers read either the previous complete output or the new complete one.
- Each run records which inputs it read, with their period or version, and which outputs it produced.

Boundary:
- A failed stage stops the stages that depend on it; no stage consumes the output of one that failed.
