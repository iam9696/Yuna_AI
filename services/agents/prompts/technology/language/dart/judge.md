# Technology: Dart review

Dart code is defective when:
- it uses the postfix `!` operator to silence the analyzer on a value that can be absent;
- a `Future` it starts is neither awaited, returned nor wrapped in `unawaited()`;
- `dart analyze` reports an error on it;
- a file differs from what `dart format` leaves;
- a type, extension or enum is not `UpperCamelCase`, a file, directory or package is not `lowercase_with_underscores`, or a member, variable, parameter or constant is not `lowerCamelCase`;
- a `StreamSubscription` is left uncancelled or a `StreamController` unclosed when its owner is disposed.
