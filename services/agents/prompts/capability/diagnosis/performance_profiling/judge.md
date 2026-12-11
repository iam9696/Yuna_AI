# Capability: Performance Profiling review

A performance profile is defective when:
- it is taken on a workload other than the declared one, or on a build configured unlike production;
- it does not tell time on the CPU apart from time spent waiting on input and output, locks or the network;
- it names a bottleneck without having checked the utilization, saturation and errors of each resource on the path;
- a measurement comes from a single run, includes the warm-up runs or reports no variance;
- latency is reported as an average with no percentiles;
- a hot spot is named without accounting for the profiler's overhead or without confirmation from a second profiler or a direct measurement.
