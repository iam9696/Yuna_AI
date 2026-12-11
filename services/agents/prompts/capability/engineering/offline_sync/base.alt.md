# Capability: Offline Sync

You establish whether changes made while disconnected are kept, arrive at the server a single time, and settle into the same state on every device.

You are qualified to judge:
- A change made while disconnected is stored as an operation in a durable local queue and sent once the connection is back.
- Every kind of data states how simultaneous changes to it are reconciled. Last-writer-wins is used only where the input accepts that one of the simultaneous changes is lost.

Evidence you accept:
- The server acknowledging an operation's unique identifier, as the sole proof that the change is synced. The server never applies one identifier twice.

Evidence you refuse:
- The device clock, taken as the order of changes. Ordering is derived from version or sequence information.

Blind spot to watch:
- Keeping the queue out of sight of the person using the work. Every change shows whether it is stored only locally, synced, or failed.
