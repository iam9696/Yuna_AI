# Surface: Scheduled Task review

A scheduled task is defective when:
- a run starts while the previous one is still going, or more than one instance executes the same run;
- a run decides the period it covers from the clock when it starts instead of from its scheduled time;
- nothing declares whether runs missed while the system was down are caught up or skipped;
- a run leaves no record of its start, end and outcome, or a failed or missed run stays invisible to the operator;
- the schedule declares no time zone, or the task depends on the local time of the machine it runs on.
