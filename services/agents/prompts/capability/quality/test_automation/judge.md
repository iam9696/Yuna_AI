# Capability: Test Automation review

Automated tests are defective when:
- a test can pass on one run and fail on another of the same code, or depends on a clock, randomness or network it does not control;
- a test relies on state another test leaves, or fails when run alone or in a different order;
- a test asserts nothing, or asserts something that stays true when the behavior under test breaks;
- a behavior that a lower level can observe is tested only through the whole system;
- a test reads private state or checks the order of internal calls instead of what the public interface returns or leaves observable;
- a test the work adds fails against the code the work delivers;
- a test double replaces the unit under test, or replaces a collaborator that is fast, deterministic and part of the work.
