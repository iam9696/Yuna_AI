# Capability: Workflow Automation review

An automated workflow is defective when:
- a step repeats its effect when it runs again for the same trigger;
- a step calls an external system with no timeout;
- a failed step is retried without a limit or without growing delays, or a step that keeps failing is dropped instead of reaching a dead-letter destination with its input;
- a run keeps no record of its completed steps and their input, or a resumed run repeats a step that already completed;
- an inbound trigger from an external sender is processed before its signature or credential is verified;
- a run that fails after earlier steps produced external effects leaves one of them without its compensating step, or compensates them out of reverse order.
