# Technology: styled-components

Constraints for styles that use styled-components 6:
- Every styled component and style object is declared at module scope; none is created inside a component's render.
- Props that exist only for styling carry the transient `$` prefix (`$variant`, `$active`), or `shouldForwardProp` filters them out.
- Components get theme values from `ThemeProvider`, reading them through the `theme` argument of a style function or through `useTheme()`.
- Frequently changing style values, such as a position or a size that follows input or animation, go through `.attrs()` as inline style; the template does not interpolate them.
- `createGlobalStyle` declares the global styles, and the component it returns is rendered a single time, at the root of the tree.
