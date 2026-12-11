# Technology: Zustand

Constraints for client state kept in Zustand 5 stores:
- A store comes from the named export `create`; in TypeScript it uses the curried call `create<State>()(…)`.
- Components subscribe with a selector that picks just the part they use (`useStore((s) => s.count)`); none reads the store whole.
- When a selector builds a new object or array, it goes inside `useShallow`.
- `set` merges one level deep: to change a nested object, pass a spread copy of it (`set((s) => ({ filters: { ...s.filters, query } }))`).
- A server-rendered app builds its store for each request with `createStore` and hands it down through React context; request data never sits in a store defined at module level.
