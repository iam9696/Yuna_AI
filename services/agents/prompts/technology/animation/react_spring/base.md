# Technology: React Spring

Constraints for animation written with React Spring:
- Animation of DOM elements imports its hooks and `animated` from `@react-spring/web`.
- Spring values are rendered only through `animated` elements (`animated.div`…) or components wrapped with `animated()`; a plain element does not update from them.
- An animation started by an event uses the `api` returned by the function form of `useSpring`, `useSprings` or `useTrail` and calls `api.start()`.
- Elements that animate as they mount and unmount render through `useTransition`, with a key for each item.
