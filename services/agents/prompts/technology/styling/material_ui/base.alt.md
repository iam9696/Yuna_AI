# Technology: Material UI

Constraints for interfaces that use Material UI:
- `createTheme` with `ThemeProvider` customizes the theme, and `theme.components` holds each component's defaults and overrides (`defaultProps`, `styleOverrides`); global rules on the `.Mui*` class names are not written.
- The `sx` prop carries a single, local style adjustment to a Material UI component; `styled()` creates, once, a styled variant meant for reuse.
- Imports from Material UI are named imports from `@mui/material` or one-level paths such as `@mui/material/Button`; nothing deeper is imported.
- Material UI 7's `Grid` receives its column spans through `size` (`size={{ xs: 12, md: 6 }}`) and takes no `item` prop; the legacy `Grid` props `xs`, `sm`, `md`, `lg` and `xl` do not appear.
