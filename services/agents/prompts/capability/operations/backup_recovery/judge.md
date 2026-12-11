# Capability: Backup and Recovery review

A backup and recovery design is defective when:
- a data store has no declared recovery point objective or recovery time objective, or its backups run less often than its recovery point objective allows;
- a backup is stored unencrypted, or more people or services can read it than can read the data it holds;
- a backup has no declared retention period, or copies past it are kept;
- a store has no written restore procedure, or its steps cannot be followed without its author;
- a backup is counted as recovery without a tested restore, or without that restore timed against the recovery time objective;
- every copy lives on the primary site or within reach of the credentials that can delete or alter the primary data.
