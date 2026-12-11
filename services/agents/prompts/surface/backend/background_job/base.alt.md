# Surface: Background Job

Work carried out apart from the request that asked for it.

Responsibilities:
- The request that launches a job answers once the job is recorded, returning an identifier that lets the job's state be queried.
- A job run twice leaves exactly the result of a single run.
- A job that fails is retried a limited number of times, each attempt after a longer wait; once the last attempt fails it is moved aside as failed, together with its error, where it is visible to the operator.
- Every job has a maximum running time; when a job goes past it, it is stopped and counted as failed.

Boundary:
- A job is given identifiers and small values, never the session of the request or a copy of a record; it reads the record as it stands when it runs.
