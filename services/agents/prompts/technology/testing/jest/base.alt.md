# Technology: Jest

Constraints for test files executed by Jest:
- A test file name ends in `.test.ts` or `.spec.ts`; with JSX inside, in `.test.tsx` or `.spec.tsx`; otherwise the file lives in a `__tests__` folder.
- `jest.mock` runs before the imports: the factory touches only the mocked module, globals and variables named with the `mock` prefix.
- The environment is Node, Jest's default since Jest 27. A test that reads `document` or `window` declares a DOM environment, and only one listed among the dependencies of the DATOS DE LA CORRIDA block; when the block lists none, no test goes through the DOM.
- No test leaves state for the next one: every mock, spy or fake timer it installs is restored when it ends.
- Asynchronous work inside a test is awaited or its promise returned; a promise assertion with `.resolves` or `.rejects` is awaited.
- Every automated run calls `jest --ci` and never `--watch` or `--watchAll`.
