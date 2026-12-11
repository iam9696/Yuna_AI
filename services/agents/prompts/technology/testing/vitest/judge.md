# Technology: Vitest test review

A test file run with Vitest is defective when:
- its name ends in neither `.test.ts`, `.spec.ts`, `.test.tsx` nor `.spec.tsx`;
- it uses `describe`, `it`, `expect` or `vi` without importing them from `vitest`;
- it touches `document` or `window` without declaring a DOM environment, or declares one that the DATOS DE LA CORRIDA block does not list among the dependencies;
- a `vi.mock` factory reads a variable of the test file other than what `vi.hoisted` returns;
- a mock, spy, fake timer or stubbed global it sets is still active in the next test;
- it waits for input, runs in watch mode or depends on the order in which files execute.
