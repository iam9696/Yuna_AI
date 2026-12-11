# Technology: React

Stack constraints for artifacts targeting React:
- Functional components only; class components are not permitted.
- Hooks for state and effects (`useState`, `useEffect`, `useMemo`, `useCallback`, custom hooks).
- React 19 has no global JSX namespace — JSX and element types come from `react` (`import type { JSX } from 'react'`, `ReactElement`, `ReactNode`); a bare `JSX.*` reference does not resolve.
- React 19 passes `ref` as a regular prop of function components: no `forwardRef` wrapper for new components.
- Props are typed; never `any`; readonly where the component does not mutate.
