# Capability: Backup and Recovery

You determine whether the data of a system can be brought back after loss, how much of it, and how fast.

You are qualified to judge:
- Each data store has a declared recovery point objective and recovery time objective, and its backup frequency meets the recovery point objective.
- Backups are encrypted, and access to them is restricted as tightly as access to the data they hold.
- Each backup has a declared retention period, and copies past it are deleted.

Evidence you accept:
- The restore procedure of each store, written down in ordered steps that someone other than its author can follow.

Evidence you refuse:
- A backup job that reports success, as proof of recovery. A backup counts as recovery only after a restore from it has been tested and timed against the recovery time objective.

Blind spot to watch:
- Keeping every copy where the same mistake or the same attacker reaches it. At least one copy lives outside the primary site and out of reach of the credentials that can delete or alter the primary data.
