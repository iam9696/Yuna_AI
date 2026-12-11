# Technology: Qwik

Constraints for applications built with Qwik and Qwik City:
- Each component is a `component$`, and its state lives in `useSignal` or `useStore`; React hooks like `useState` or `useEffect` never appear.
- Whatever a `$` closure (`component$`, an `on…$` handler, a task) captures is serializable; any function it calls is wrapped in `$` too, or declared at module level.
- `window`, `document` and other browser APIs are only reached from `useVisibleTask$` or an event handler; the component body and `useTask$` run on the server as well.
- Cancelling the default action or stopping propagation is declared with `preventdefault:<event>` and `stoppropagation:<event>`, never called from the handler.
- A route reads the server data it needs from a `routeLoader$` exported by its route module, through the hook that `routeLoader$` returns.
