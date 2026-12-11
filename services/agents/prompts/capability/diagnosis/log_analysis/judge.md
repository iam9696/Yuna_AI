# Capability: Log Analysis review

A log analysis is defective when:
- events from several sources are ordered by timestamps without a time zone or offset, or without accounting for the clock difference between hosts;
- lines are attributed to one request or operation by their position in the file instead of by a shared correlation or trace identifier;
- an error pattern is called an anomaly without comparing its frequency with a period of normal operation;
- two events that appear together are presented as cause and effect with no mechanism linking them;
- a conclusion rests on a missing line without showing that the path logs at the active level and that the logs of that interval were neither sampled nor dropped.
