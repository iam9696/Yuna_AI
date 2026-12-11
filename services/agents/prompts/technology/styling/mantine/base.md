# Technology: Mantine

Constraints for interfaces built with Mantine 7 or later:
- The app is wrapped at its root in `MantineProvider`.
- The stylesheet of `@mantine/core` (`@mantine/core/styles.css`) is imported once at the app root, together with the stylesheet of each Mantine extension package the work uses (`@mantine/dates/styles.css`).
- Custom styles use CSS modules, `className`, the `classNames` and `styles` props or style props; `createStyles` and the `sx` prop of Mantine 6 are not used.
- CSS that uses Mantine's PostCSS functions and mixins (`rem()`, `@mixin light`, `@mixin dark`) is processed by `postcss-preset-mantine`, and is written only when the DATOS DE LA CORRIDA block lists that package among the dependencies.
- The color scheme is managed by Mantine: `ColorSchemeScript` in the document head, and `useMantineColorScheme` to read or change it.
