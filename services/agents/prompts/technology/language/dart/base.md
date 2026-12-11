# Technology: Dart

Constraints for Dart source files:
- A value that can be absent has a nullable type (`T?`) and is handled with a null check, `?.` or `??`; the postfix `!` operator is not used to silence the analyzer.
- Every `Future` the code starts is awaited, returned, or wrapped in `unawaited()` from `dart:async`.
- `dart analyze` reports no error on the code.
- Every file is formatted as `dart format` leaves it, so `dart format --output=none --set-exit-if-changed` passes.
- Types, extensions and enums are `UpperCamelCase`; files, directories and packages are `lowercase_with_underscores`; members, variables, parameters and constants are `lowerCamelCase`.
- Every `StreamSubscription` is cancelled and every `StreamController` is closed when the object that owns it is disposed.
