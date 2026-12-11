# Technology: Sass

Constraints for stylesheets written in Sass:
- Sass is compiled with Dart Sass (the `sass` or `sass-embedded` package); `node-sass` and LibSass are not used.
- Sass files load each other with `@use` and `@forward`; `@import`, deprecated in Dart Sass 1.80.0, is not used.
- Built-in functions are called through their modules loaded with `@use` (`color.adjust`, `map.get`, `string.index`, `math.percentage`); the global names (`darken`, `map-get`, `str-index`, `percentage`) are not used.
- Division is written with `math.div()` from `sass:math`, never with `/` between two values.
- Selectors are nested only for pseudo-classes, pseudo-elements and state modifiers of the parent selector (`&:hover`, `&::before`, `&.is-active`); descendant selectors are not built by nesting.
- A variable a module lets its users configure is declared with `!default`, and users set it through `@use ... with (...)`, not by assigning it after loading the module.
