# Technology: Jotai

Constraints for client state kept in Jotai 2 atoms:
- Define atoms at module scope; an atom that depends on props is memoized with `useMemo` or `useRef`, and none is recreated on every render.
- Reading only goes through `useAtomValue`, writing only through `useSetAtom`; `useAtom` is for a component that does both.
- What is computed from other atoms is a derived read-only atom, `atom((get) => …)`, never an effect copying the result into a second atom.
- A component reading an async atom sits inside a `Suspense` boundary, or reads that atom via `loadable` or `unwrap`.
