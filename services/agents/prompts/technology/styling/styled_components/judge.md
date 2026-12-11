# Technology: styled-components review

Styles written with styled-components 6 are defective when:
- a styled component or a style object is created inside a component's render;
- a prop read only by the styles has no `$` prefix and is not filtered with `shouldForwardProp`;
- a component obtains theme values by any means other than `ThemeProvider` with the `theme` argument of a style function or `useTheme()`;
- a value that changes on every update, such as a position or a size driven by input or animation, is interpolated into the template instead of passed through `.attrs()` as inline style;
- global styles are written outside `createGlobalStyle`, or its component is rendered more than once or away from the root of the tree.
