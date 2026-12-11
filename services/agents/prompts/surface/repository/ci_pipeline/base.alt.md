# Surface: CI Pipeline

The pipeline definition that installs, checks, tests and builds each change pushed to the repository.

Responsibilities:
- The install step reads the committed lockfile and uses the mode that stops when lockfile and manifest do not match.
- Each check, test and build step runs the command the repository declares for it, never a variant written only for the pipeline.
- When a step fails, the pipeline fails; no step swallows its own error.

Boundary:
- Credentials are read from the pipeline's secret store; the definition never contains one and the logs never print one.
- A third-party step is referenced by an immutable reference, a full commit hash or a digest, and never by a tag or branch that can move.
