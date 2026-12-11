# Surface: Test Suite

The automated tests of the repository and the command that runs them all.

Responsibilities:
- Every test passes in one run of the test command the repository declares.
- The suite finishes in one non-interactive run, with no watch mode and no input.
- Each test sets up what it needs and leaves nothing behind; no test depends on another test or on the order in which tests run.
- Each test asserts a result of the code under test and fails when that result is wrong.

Boundary:
- Tests reach no real network, external service or production data, and depend on no clock or random value they do not fix; what lies outside the code under test is replaced by a test double.
