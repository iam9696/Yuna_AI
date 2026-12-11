# Surface: Scheduled Task

Work that starts by itself at times set by a schedule.

Responsibilities:
- A run does not start while the previous run of the same task is still going, and only one instance executes each run, however many replicas there are.
- Each run works on the period it is due for, computed from its scheduled time, not from the clock when it starts.
- The task declares what happens to runs missed while the system was down: they are caught up or skipped.
- Each run records its start, its end and its outcome; a failed or missed run is visible to the operator.

Boundary:
- The schedule declares its time zone; the task never depends on the local time of the machine it runs on.
