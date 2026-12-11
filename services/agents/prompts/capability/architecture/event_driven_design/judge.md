# Capability: Event-Driven Design review

An event-driven design is defective when:
- an event is named as a request for something to happen, or a command is published as if it were an event;
- a consumer relies on the order of events with different keys or partitions;
- a state change can commit without its event being published, or its event can be published without the change committing;
- an event has no declared schema, or a change to it removes or retypes a field without making a new version;
- a consumer produces a different result when it receives the same event twice;
- a message that cannot be processed is dropped, retried without end, or set aside without the reason it failed.
