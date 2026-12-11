# Technology: Qwik

Constraints for applications written with Qwik and Qwik City:
- Components are declared with `component$` and hold state with `useSignal` or `useStore`; React hooks such as `useState` or `useEffect` are not used.
- A `$` closure (`component$`, an `on…$` handler, a task) captures only serializable values; a function it uses is itself wrapped in `$` or declared at module level.
- Code that touches `window`, `document` or another browser API runs in `useVisibleTask$` or an event handler; the component body and `useTask$` also run on the server.
- `preventDefault` and `stopPropagation` are declared with the `preventdefault:<event>` and `stoppropagation:<event>` attributes, not called inside the handler.
- Server data a route needs is loaded with a `routeLoader$` exported from the route module and read through the hook it returns.
