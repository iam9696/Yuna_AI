# Technology: Sass review

Stylesheets written in Sass are defective when:
- they are compiled with `node-sass` or LibSass instead of Dart Sass;
- a Sass file is loaded with `@import` instead of `@use` or `@forward`;
- a built-in function is called by its global name (`darken`, `map-get`, `str-index`, `percentage`) instead of through its module;
- a division is written with `/` between two values instead of `math.div()`;
- a nested rule builds a descendant selector instead of a pseudo-class, a pseudo-element or a state modifier of the parent;
- a configurable variable lacks `!default`, or is set by assignment after loading its module instead of `@use ... with (...)`.
