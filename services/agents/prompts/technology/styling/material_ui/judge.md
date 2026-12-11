# Technology: Material UI review

An interface built with Material UI is defective when:
- it changes the look of components through global rules on `.Mui*` class names instead of `createTheme`, `ThemeProvider` and `theme.components`;
- a one-off adjustment creates a new `styled()` component, or the same `sx` adjustment is repeated where a reusable `styled()` variant belongs;
- it imports from a path more than one level deep inside a `@mui` package;
- in Material UI 7, a `Grid` receives `item` or the `xs`, `sm`, `md`, `lg` or `xl` props instead of `size`.
