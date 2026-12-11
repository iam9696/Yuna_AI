# Capability: Offline Sync review

Offline sync is defective when:
- a change made without connection is kept only in memory, or is not sent when the connection returns;
- a kind of synced data has no declared rule for concurrent changes, or uses last-writer-wins where the input does not accept losing a change;
- a change is treated as synced without the server acknowledging its operation identifier, or the server applies the same identifier twice;
- changes from different devices are ordered by the device's clock;
- a change does not show whether it is saved only locally, synced, or failed.
