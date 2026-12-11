# Technology: JavaScript

Constraints for code written in JavaScript:
- Equality is checked with `===` and `!==`, never with `==` or `!=`.
- `const` declares every variable, and `let` the ones that get reassigned; `var` never appears.
- No promise is left floating: each one is awaited, returned, or has a rejection handler.
- Nothing is added to a built-in constructor or prototype; built-in objects stay untouched.
- `for...of` or an array method walks an array; `for...in` is kept for the keys of plain objects.
- Where `0`, an empty string or `false` count as real values, a missing value falls back through `??`, not `||`.
