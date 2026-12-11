# Surface: Background Job review

A background job is defective when:
- the request that starts it waits for the job to finish, or returns no identifier through which the job's state can be queried;
- running it twice leaves a different result than running it once;
- a failure is retried without limit or without a growing delay, or after the last attempt the job disappears instead of being set apart as failed with its error;
- it has no maximum running time, or one that exceeds it keeps running or is not counted as failed;
- it is given the request's session or a copy of a record instead of identifiers and small values.
