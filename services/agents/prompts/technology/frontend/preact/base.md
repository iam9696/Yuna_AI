# Technology: Preact

Constraints for interfaces written with Preact 10:
- Hooks are imported from `preact/hooks`, not from `preact` or `react`.
- A library written for React is used only when `react` and `react-dom` resolve to `preact/compat` through aliases the DATOS DE LA CORRIDA block declares.
- Text fields react to typing through `onInput`; `onChange` fires only when the value is committed.
- The application is mounted with `render` from `preact`, and prerendered HTML is taken over with `hydrate`.
