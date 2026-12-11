# Technology: JavaScript

Constraints for JavaScript source files:
- Comparisons use `===` and `!==`; `==` and `!=` are not used.
- Variables are declared with `const`, or with `let` when they are reassigned; `var` is not used.
- Every promise is awaited, returned, or given a rejection handler; none is left floating.
- Built-in objects are never modified: no method or property is added to a built-in constructor or prototype.
- Arrays are iterated with `for...of` or array methods; `for...in` iterates only the keys of plain objects.
- A default for a missing value is given with `??`, not with `||`, wherever `0`, an empty string or `false` are valid values.
