# Technology: JavaScript review

JavaScript code is defective when:
- it compares with `==` or `!=`;
- it declares a variable with `var`, or with `let` where it is never reassigned;
- a promise is neither awaited, returned nor given a rejection handler;
- it adds a method or property to a built-in constructor or prototype;
- it iterates an array with `for...in`;
- it supplies a default with `||` where `0`, an empty string or `false` are valid values.
