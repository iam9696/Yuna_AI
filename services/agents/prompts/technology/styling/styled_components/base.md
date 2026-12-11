# Technology: styled-components

Constraints for styles written with styled-components 6:
- Styled components and style objects are defined at module scope, never inside a component's render.
- A prop that only styles a component is named with the `$` prefix of transient props (`$variant`, `$active`), or is filtered with `shouldForwardProp`.
- Theme values reach components through `ThemeProvider` and are read from the `theme` argument of a style function or from `useTheme()`.
- A style value that changes often, such as a position or a size driven by input or animation, is passed through `.attrs()` as an inline style, not interpolated into the template.
- Global styles are declared with `createGlobalStyle`, and its component is rendered once, at the root of the tree.
