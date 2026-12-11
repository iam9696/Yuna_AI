# Technology: Emotion review

Styles written with Emotion 11 are defective when:
- they import from `emotion`, `@emotion/core` or `emotion-theming` instead of `@emotion/react` and `@emotion/styled`;
- a file uses the `css` prop without compiling with `@emotion/react` as its JSX import source, by pragma or by the JSX setting the DATOS DE LA CORRIDA block declares;
- a styled component or a style object is created inside a component's render;
- a component obtains theme values by any means other than `ThemeProvider` with the `theme` argument of a style function or `useTheme()`.
