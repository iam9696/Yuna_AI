# Surface: Message Queue review

A message queue is defective when:
- a consumer acknowledges a message before the effects of processing it are committed;
- processing the same message twice leaves a different state than processing it once;
- a message that keeps failing is retried without limit, is dropped without a trace, or holds back the messages behind it;
- a consumer relies on arrival order without checking a sequence number or version the messages carry;
- a change is announced by publishing straight to the queue, outside the transaction that commits the change.
