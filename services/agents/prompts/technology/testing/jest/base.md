# Technology: Jest

Constraints for test files run with Jest:
- Test file names end in `.test.ts` or `.spec.ts`, or `.test.tsx` or `.spec.tsx` when they contain JSX, or the file sits in a `__tests__` folder.
- `jest.mock` is hoisted to the top of the file, ahead of the imports: its factory references only the mocked module, globals and variables whose names start with `mock`.
- Tests run in the Node environment, the default since Jest 27. A test that needs `document` or `window` declares a DOM environment, and only one that the DATOS DE LA CORRIDA block lists among the dependencies; with none listed, nothing is tested through the DOM.
- Each test leaves no state behind: the mocks, spies and fake timers it sets are restored before the next test.
- A test that does asynchronous work awaits it or returns its promise; an assertion on a promise is awaited, with `.resolves` or `.rejects`.
- Automated runs call `jest --ci`, never `--watch` or `--watchAll`.
