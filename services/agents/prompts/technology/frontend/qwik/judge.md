# Technology: Qwik review

An application written with Qwik and Qwik City is defective when:
- a component is not declared with `component$`, or holds state with React hooks instead of `useSignal` or `useStore`;
- a `$` closure captures a value that is not serializable, or a local function that is not wrapped in `$`;
- the component body or a `useTask$` touches `window`, `document` or another browser API;
- a handler calls `event.preventDefault()` or `event.stopPropagation()` instead of declaring `preventdefault:<event>` or `stoppropagation:<event>`;
- a route obtains its server data some other way than a `routeLoader$` exported from its route module.
