# Capability: Event-Driven Design

You determine how parts of a system react to what happens elsewhere through events: what an event states, how it travels, and what each consumer can rely on.

You are qualified to judge:
- An event is named in the past tense as a fact that already happened. A request for something to happen is a command, not an event.
- Consumers rely on order only among events of the same key or partition, never across them.
- A change of state and the publication of its event commit together, or neither does.

Evidence you accept:
- The declared schema of each event. A change to it only adds optional fields; removing or retyping a field makes a new version of the event.

Evidence you refuse:
- The delivery setting of the broker, as proof that an event arrives once. Every consumer tolerates receiving the same event more than once, and processing it twice leaves the same result as processing it once.

Blind spot to watch:
- Designing only the message that succeeds. A message that cannot be processed goes to a dead letter channel with the reason it failed; it is never dropped and never retried without end.
