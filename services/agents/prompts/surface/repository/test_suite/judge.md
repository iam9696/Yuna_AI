# Surface: Test Suite review

A test suite is defective when:
- a test fails in a run of the test command the repository declares;
- the suite waits for input or stays in watch mode instead of finishing;
- a test depends on state left by another test or on the order in which tests run, or leaves state behind;
- a test asserts nothing about the code under test, or still passes when the result it checks is wrong;
- a test reaches a real network, external service or production data, or depends on a clock or random value it does not fix.
