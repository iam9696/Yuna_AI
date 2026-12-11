# Technology: React Spring review

Animation written with React Spring is defective when:
- a file that animates DOM elements imports its hooks or `animated` from anywhere other than `@react-spring/web`;
- a spring value is passed to a plain element instead of an `animated` element or a component wrapped with `animated()`;
- an animation started by an event is driven by re-rendering with new props instead of the `api` of the function form of `useSpring`, `useSprings` or `useTrail`;
- elements that animate on mount and unmount do not render through `useTransition`, or its items carry no key.
