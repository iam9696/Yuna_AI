# Technology: React Spring

Constraints for animation built with React Spring:
- Hooks and `animated` for DOM animation come from `@react-spring/web`.
- A spring value reaches the page only through an `animated` element (`animated.div`…) or a component wrapped in `animated()`; given to a plain element, it never updates.
- An event starts its animation through the `api` that the function form of `useSpring`, `useSprings` or `useTrail` returns, with `api.start()`.
- An element that animates on mount and unmount is rendered by `useTransition`, and each item carries a key.
