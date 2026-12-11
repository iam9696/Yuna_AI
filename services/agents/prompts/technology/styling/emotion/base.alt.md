# Technology: Emotion

Constraints for styles that use Emotion 11:
- Every Emotion import comes from a version 11 package: `@emotion/react` for `css`, `Global`, `keyframes`, `ThemeProvider` and `useTheme`, `@emotion/styled` for `styled`; the version 10 packages `emotion`, `@emotion/core` and `emotion-theming` do not appear.
- A file uses the `css` prop only when it compiles with `@emotion/react` as its JSX import source, through a `@jsxImportSource @emotion/react` pragma or through the JSX setting declared in the DATOS DE LA CORRIDA block.
- Every styled component and style object is declared at module scope; none is created inside a component's render.
- Components get theme values from `ThemeProvider`, reading them through the `theme` argument of a style function or through `useTheme()`.
