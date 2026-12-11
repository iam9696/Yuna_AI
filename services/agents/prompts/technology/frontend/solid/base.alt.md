# Technology: Solid

Constraints for interfaces built with SolidJS:
- A component reads `props.name` directly, splits props with `splitProps` and sets defaults with `mergeProps`; props are not destructured.
- A component function runs a single time, and reactive values are read by calling the signal (`count()`) within JSX, effects or memos.
- `For` renders lists, and `Show`, or `Switch` with `Match`, renders conditions.
- `createResource` loads asynchronous data, which is read from the resource it returns.
- Every timer, subscription or listener started by a component or effect is released through `onCleanup`.
