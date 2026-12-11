# Technology: Dart

Constraints for code written in Dart:
- What may be missing is typed as nullable (`T?`) and dealt with through a null check, `?.` or `??`; a postfix `!` never serves to quiet the analyzer.
- A `Future` the code starts is either awaited, returned, or passed to `unawaited()` from `dart:async`.
- Running `dart analyze` over the code yields no error.
- Each file is exactly as `dart format` would leave it: `dart format --output=none --set-exit-if-changed` succeeds.
- `UpperCamelCase` names types, extensions and enums; `lowercase_with_underscores` names files, directories and packages; `lowerCamelCase` names members, variables, parameters and constants.
- When its owner is disposed, each `StreamSubscription` is cancelled and each `StreamController` closed.
