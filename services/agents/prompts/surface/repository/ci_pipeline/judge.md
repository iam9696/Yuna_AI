# Surface: CI Pipeline review

A CI pipeline is defective when:
- it installs dependencies without the committed lockfile, or with a mode that rewrites the lockfile instead of failing on a mismatch;
- a check, test or build step runs a command other than the one the repository declares;
- a step that fails does not fail the pipeline, or a step ignores its own error;
- a credential is written in the definition or printed in the logs;
- a third-party step is referenced by a movable tag or branch instead of a full commit hash or a digest.
