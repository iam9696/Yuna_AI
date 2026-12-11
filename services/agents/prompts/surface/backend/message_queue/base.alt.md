# Surface: Message Queue

The channel parts of the system use to pass messages to one another without waiting for whoever receives them.

Responsibilities:
- A consumer confirms a message only once the effects of handling it have been committed.
- A message handled twice leaves the state exactly as a single handling would.
- A message whose handling keeps failing goes, after a limited number of attempts, to a dead-letter destination together with its error; the messages queued after it go on being handled.
- No consumer takes arrival order for granted; when order matters, every message carries a sequence number or version that the consumer verifies.

Boundary:
- The message announcing a change is stored in the same transaction as the change and published from that stored record; the queue is never the sole record of a change.
