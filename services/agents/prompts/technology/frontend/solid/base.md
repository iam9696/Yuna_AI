# Technology: Solid

Constraints for interfaces written with SolidJS:
- Props are read as `props.name`, split with `splitProps` and given defaults with `mergeProps`; they are never destructured.
- The component function runs once; reactive values are read by calling the signal (`count()`) inside JSX, effects or memos.
- Lists render with the `For` component and conditions with `Show`, or `Switch` and `Match`.
- Asynchronous data is loaded with `createResource` and read through the resource it returns.
- Timers, subscriptions and listeners set up in a component or an effect are released with `onCleanup`.
