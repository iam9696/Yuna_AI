# Technology: Vitest

Constraints for test files executed by Vitest:
- A test file name ends in `.test.ts` or `.spec.ts`; with JSX inside, in `.test.tsx` or `.spec.tsx`.
- Import `describe`, `it`, `expect` and `vi` from `vitest`; the test API is never taken as global.
- The environment is Node. A test that reads `document` or `window` declares a DOM environment, and only one listed among the dependencies of the DATOS DE LA CORRIDA block; when the block lists none, no test goes through the DOM.
- `vi.mock` runs before the imports: the factory references the mocked module and the values `vi.hoisted` returns, and no variable declared in the test file.
- No test leaves state for the next one: every mock, spy, fake timer or stubbed global it installs is restored when it ends.
- The suite completes in one non-interactive run: no watch mode, no prompts for input, no reliance on file execution order.
