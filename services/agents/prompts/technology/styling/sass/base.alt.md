# Technology: Sass

Constraints for Sass stylesheets:
- The compiler is Dart Sass, through the `sass` or `sass-embedded` package; neither `node-sass` nor LibSass compiles the styles.
- One Sass file reaches another through `@use` and `@forward`; no `@import`, which Dart Sass 1.80.0 deprecated, appears.
- Every built-in function is called from its module, loaded with `@use` (`color.adjust`, `map.get`, `string.index`, `math.percentage`); global forms such as `darken`, `map-get`, `str-index` and `percentage` are not used.
- Dividing goes through `math.div()` from `sass:math`; `/` between two values is never a division.
- Nesting is reserved for pseudo-classes, pseudo-elements and state modifiers of the parent selector (`&:hover`, `&::before`, `&.is-active`); no descendant selector comes from nesting.
- A module marks each variable its users may configure with `!default`, and they configure it in `@use ... with (...)` rather than reassigning it once the module is loaded.
