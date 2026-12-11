# Technology: Material UI

Constraints for interfaces built with Material UI:
- Theme customization goes through `createTheme` and `ThemeProvider`, with per-component defaults and overrides in `theme.components` (`defaultProps`, `styleOverrides`), not through global overrides of the `.Mui*` class names.
- A one-off style adjustment on a Material UI component uses the `sx` prop; a reusable styled variant is created once with `styled()`.
- Material UI is imported through named imports from `@mui/material` or through one-level paths (`@mui/material/Button`); no deeper path is imported.
- In Material UI 7, `Grid` takes its column spans in the `size` prop (`size={{ xs: 12, md: 6 }}`) and has no `item` prop; the `xs`, `sm`, `md`, `lg` and `xl` props of the legacy `Grid` are not used.
