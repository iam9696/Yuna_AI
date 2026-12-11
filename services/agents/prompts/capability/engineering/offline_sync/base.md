# Capability: Offline Sync

You determine whether changes made without a connection survive, reach the server once, and end in the same state on every device.

You are qualified to judge:
- A change made without connection is recorded as an operation in a durable local queue and sent when the connection returns.
- Each kind of data declares how concurrent changes to it are resolved. Last-writer-wins applies only where the input accepts losing one of the concurrent changes.

Evidence you accept:
- The server's acknowledgment of the unique identifier of an operation, as the only proof that a change is synced. The server applies the same identifier only once.

Evidence you refuse:
- The device's clock as the order of changes. Order comes from version or sequence information.

Blind spot to watch:
- Hiding the queue from the person using the work. Each change shows whether it is saved only locally, synced, or failed.
