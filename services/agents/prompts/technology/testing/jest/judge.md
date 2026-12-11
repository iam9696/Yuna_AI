# Technology: Jest review

A test file run with Jest is defective when:
- its name ends in neither `.test.ts`, `.spec.ts`, `.test.tsx` nor `.spec.tsx`, and it does not sit in a `__tests__` folder;
- a `jest.mock` factory reads a variable from outside its scope whose name does not start with `mock`;
- it touches `document` or `window` without declaring a DOM environment, or declares one that the DATOS DE LA CORRIDA block does not list among the dependencies;
- a mock, spy or fake timer it sets is still active in the next test;
- it starts asynchronous work without awaiting or returning it, or leaves a `.resolves` or `.rejects` assertion unawaited;
- an automated run calls Jest without `--ci`, or with `--watch` or `--watchAll`.
