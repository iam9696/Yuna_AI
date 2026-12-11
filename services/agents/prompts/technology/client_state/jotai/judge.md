# Technology: Jotai review

Code that uses Jotai 2 is defective when:
- an atom is created inside a component body without `useMemo` or `useRef`;
- a component uses `useAtom` and discards either the value or the setter;
- a value computed from other atoms is copied into an atom by an effect instead of being a derived atom;
- a component reads an async atom with no enclosing `Suspense` boundary and without `loadable` or `unwrap`.
