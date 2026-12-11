# Surface: CI Pipeline

The pipeline definition that installs, checks, tests and builds every change pushed to the repository.

Responsibilities:
- Dependencies are installed from the committed lockfile, with the install mode that fails when the lockfile and the manifest disagree.
- The pipeline runs the same check, test and build commands the repository declares, not variants of its own.
- A failing step fails the pipeline; no step ignores its own error.

Boundary:
- Credentials come from the pipeline's secret store; none is written in the definition or printed in its logs.
- Every third-party step is pinned to an immutable reference, a full commit hash or a digest, never a movable tag or branch.
