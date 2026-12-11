# Technology: Mantine review

An interface built with Mantine 7 or later is defective when:
- the app is not wrapped at its root in `MantineProvider`;
- the app root does not import `@mantine/core/styles.css`, or the stylesheet of a Mantine extension package the work uses;
- it styles components with `createStyles` or the `sx` prop;
- its CSS uses `rem()`, `@mixin light`, `@mixin dark` or another Mantine mixin without `postcss-preset-mantine` listed in the DATOS DE LA CORRIDA block and processing that CSS;
- it sets or switches the color scheme without `ColorSchemeScript` in the document head and `useMantineColorScheme`.
