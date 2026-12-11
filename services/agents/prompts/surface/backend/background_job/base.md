# Surface: Background Job

Work that runs outside the request that asked for it.

Responsibilities:
- The request that starts a job returns as soon as the job is recorded, with an identifier through which the job's state can be queried.
- Running the same job twice leaves the same result as running it once.
- A failed job is retried a bounded number of times with a growing delay between attempts; after the last one it is set apart as failed, with its error, where the operator sees it.
- Each job has a maximum running time; a job that exceeds it is stopped and counts as failed.

Boundary:
- A job receives identifiers and small values, never the request's session or a copy of a record; it reads the current record when it runs.
