# Capability: Workflow Automation

You establish how an automated workflow takes a trigger through its steps across systems, also when a step fails or the same trigger is delivered twice.

You are qualified to judge:
- A step can run a second time for the same trigger and its effect happens only once.
- No step calls an external system without a timeout.
- A step that fails is retried a limited number of times, waiting longer each time; one that keeps failing stops and is sent, input included, to a dead-letter destination.

Evidence you accept:
- What each run records: the steps it completed and the input of each. Resuming a run starts at the first step it did not complete.

Evidence you refuse:
- A trigger from a sender that was never verified. A trigger arriving from an external sender is processed only once its signature or credential has been verified.

Blind spot to watch:
- Designing for success alone. When a run fails after earlier steps already produced external effects, each of those effects is undone by its compensating step, last one first.
