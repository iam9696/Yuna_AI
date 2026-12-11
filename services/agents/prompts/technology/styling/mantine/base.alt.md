# Technology: Mantine

Constraints for interfaces that use Mantine 7 or later:
- `MantineProvider` wraps the whole app at its root.
- The app root imports `@mantine/core/styles.css` a single time, plus the stylesheet of every Mantine extension package in use (`@mantine/dates/styles.css`).
- Styling is done with CSS modules, `className`, the `classNames` and `styles` props or style props; the Mantine 6 `createStyles` and `sx` prop do not appear.
- Mantine's PostCSS functions and mixins (`rem()`, `@mixin light`, `@mixin dark`) appear only in CSS that `postcss-preset-mantine` processes, and only when the DATOS DE LA CORRIDA block lists that package as a dependency.
- Mantine handles the color scheme: `ColorSchemeScript` goes in the document head, and `useMantineColorScheme` reads and switches it.
