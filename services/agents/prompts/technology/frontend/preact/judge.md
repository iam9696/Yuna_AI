# Technology: Preact review

An interface written with Preact 10 is defective when:
- a hook is imported from `preact` or `react` instead of `preact/hooks`;
- it imports a library written for React and the DATOS DE LA CORRIDA block declares no aliases resolving `react` and `react-dom` to `preact/compat`;
- a text field that must follow typing listens only to `onChange` instead of `onInput`;
- the application is mounted some other way than `render` from `preact`, or prerendered HTML is mounted with `render` instead of `hydrate`.
