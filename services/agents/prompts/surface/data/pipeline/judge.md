# Surface: Data Pipeline review

A data pipeline is defective when:
- a stage does not declare the inputs it reads or the outputs it writes, or the stages run in an order those dependencies do not set;
- rerunning a stage for the same period appends to its output instead of replacing it;
- a consumer can read a partial output of a stage that is running or that failed;
- a run leaves no record of the inputs it read, with their period or version, or of the outputs it produced;
- a stage runs on the output of a stage that failed.
