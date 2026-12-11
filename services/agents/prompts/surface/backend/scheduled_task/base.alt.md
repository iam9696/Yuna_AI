# Surface: Scheduled Task

Work that launches on its own at the times a schedule sets.

Responsibilities:
- No run begins while the last run of the same task is still in progress, and a single instance carries out each run whatever the number of replicas.
- Every run handles the period it is due for, derived from its scheduled time and not from the clock at the moment it starts.
- The task states what becomes of runs missed while the system was down: either they are caught up or they are skipped.
- Every run logs when it started, when it ended and how it ended; the operator sees any run that failed or was missed.

Boundary:
- The schedule names its time zone; the task never relies on the local time of the machine that runs it.
