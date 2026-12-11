# Technology: Solid review

An interface written with SolidJS is defective when:
- a component destructures its props instead of reading `props.name` or using `splitProps` and `mergeProps`;
- a signal is read once in the component body and the value is used where it must stay reactive, outside JSX, effects or memos;
- a list renders with `.map()` instead of `For`, or a condition with a ternary or `&&` instead of `Show`, or `Switch` and `Match`;
- asynchronous data is loaded some other way than `createResource`;
- a timer, subscription or listener set up in a component or effect is not released with `onCleanup`.
