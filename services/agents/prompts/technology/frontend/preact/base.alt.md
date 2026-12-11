# Technology: Preact

Constraints for interfaces built with Preact 10:
- Every hook comes from `preact/hooks`; none is imported from `preact` or `react`.
- React libraries are used only when the DATOS DE LA CORRIDA block declares aliases that resolve `react` and `react-dom` to `preact/compat`.
- A text field follows typing with `onInput`; `onChange` only fires once the value is committed.
- `render` from `preact` mounts the application, and `hydrate` takes over prerendered HTML.
