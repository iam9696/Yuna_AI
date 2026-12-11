# Technology: Zustand

Constraints for client state held in Zustand 5 stores:
- Stores are created with the named export `create`; with TypeScript, in the curried form `create<State>()(…)`.
- A component reads the store through a selector that returns only what it uses (`useStore((s) => s.count)`), never the whole store.
- A selector that returns a new object or array is wrapped in `useShallow`.
- `set` merges only the top level of the state; a nested object is replaced by a spread copy of it (`set((s) => ({ filters: { ...s.filters, query } }))`).
- In a server-rendered app the store is created per request with `createStore` and provided through React context; no module-level store holds request data.
