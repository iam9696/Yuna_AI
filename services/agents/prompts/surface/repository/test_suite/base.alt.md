# Surface: Test Suite

The repository's automated tests together with the single command that runs all of them.

Responsibilities:
- A single run of the test command the repository declares passes every test.
- The suite completes in one run without interaction: no watch mode, no prompt for input.
- A test prepares its own state and cleans it up; none relies on another test or on the order tests run in.
- A test checks a result of the code under test, and a wrong result makes it fail.

Boundary:
- No test touches a real network, an external service or production data, or relies on a clock or a random value it has not fixed; anything outside the code under test is stood in for by a test double.
