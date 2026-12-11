# Technology: Zustand review

Code that uses Zustand 5 is defective when:
- a store is created through a default import, or, in TypeScript, without the curried form `create<State>()(…)`;
- a component reads the whole store instead of selecting what it uses;
- a selector returns a new object or array without `useShallow`;
- a `set` call passes a partial nested object and drops the keys of that object it did not copy;
- a server-rendered app keeps request data in a store created at module level.
