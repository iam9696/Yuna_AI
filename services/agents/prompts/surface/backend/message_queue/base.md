# Surface: Message Queue

The channel through which parts of the system hand messages to each other without waiting for the receiver.

Responsibilities:
- A consumer acknowledges a message only after the effects of processing it are committed.
- Processing the same message twice leaves the same state as processing it once.
- A message that keeps failing is moved, after a bounded number of attempts, to a dead-letter destination with its error; the messages behind it keep being processed.
- No consumer assumes messages arrive in order; where order matters, each message carries a sequence number or version that the consumer checks.

Boundary:
- A message that announces a change is written in the same transaction as the change and published from that record; the queue is never the only record of a change.
