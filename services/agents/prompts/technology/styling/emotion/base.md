# Technology: Emotion

Constraints for styles written with Emotion 11:
- Emotion is imported from its version 11 packages: `css`, `Global`, `keyframes`, `ThemeProvider` and `useTheme` from `@emotion/react`, `styled` from `@emotion/styled`; the version 10 packages `emotion`, `@emotion/core` and `emotion-theming` are not used.
- The `css` prop is used only in files compiled with `@emotion/react` as the JSX import source: a `@jsxImportSource @emotion/react` pragma in the file, or the JSX setting the DATOS DE LA CORRIDA block declares.
- Styled components and style objects are defined at module scope, never inside a component's render.
- Theme values reach components through `ThemeProvider` and are read from the `theme` argument of a style function or from `useTheme()`.
