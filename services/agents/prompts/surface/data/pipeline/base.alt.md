# Surface: Data Pipeline

The sequence of stages that converts input data into the outputs others rely on.

Responsibilities:
- Every stage states which inputs it reads and which outputs it writes, and the stages run in the order those dependencies set.
- A stage run again for a period it already processed overwrites its output for that period instead of adding to it.
- Consumers only ever read a stage's output whole: the earlier complete output or the new complete one.
- Every run keeps a record of the inputs it read, each with its period or version, and of the outputs it wrote.

Boundary:
- When a stage fails, the stages depending on it do not run; nothing consumes the output of a failed stage.
