# Technology: Jotai

Constraints for client state held in Jotai 2 atoms:
- Atoms are created at module scope, or memoized with `useMemo` or `useRef` when they depend on props; no atom is created anew on each render.
- A component that only reads an atom uses `useAtomValue`, one that only writes it uses `useSetAtom`, and `useAtom` is used only to do both.
- A value computed from other atoms is a read-only derived atom, `atom((get) => …)`, not an effect that copies it into another atom.
- A component that reads an async atom renders under a `Suspense` boundary, or reads the atom through `loadable` or `unwrap`.
