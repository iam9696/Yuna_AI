# Technology: Vitest

Constraints for test files run with Vitest:
- Test file names end in `.test.ts` or `.spec.ts`, or `.test.tsx` or `.spec.tsx` when they contain JSX.
- `describe`, `it`, `expect` and `vi` are imported from `vitest`; no global test API is assumed.
- Tests run in a Node environment. A test that needs `document` or `window` declares a DOM environment, and only one that the DATOS DE LA CORRIDA block declares among the dependencies; with none declared, nothing is tested through the DOM.
- `vi.mock` is hoisted ahead of the imports: its factory uses only the mocked module and what `vi.hoisted` returns, never a variable of the test file.
- Each test leaves no state behind: the mocks, spies, fake timers and stubbed globals it sets are restored before the next test.
- The suite finishes in a single non-interactive run: no watch mode, no input, no dependence on the order in which files execute.
