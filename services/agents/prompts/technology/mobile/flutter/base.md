# Technology: Flutter

Constraints for apps written with Flutter:
- A widget constructor call whose arguments are all compile-time constants is written with `const`.
- Every controller and focus node a `State` creates (`TextEditingController`, `AnimationController`, `ScrollController`, `FocusNode`) is disposed in that `State`'s `dispose` method.
- After an `await`, a `BuildContext` is used only behind a mounted check: `context.mounted`, or `mounted` inside a `State`.
- A `build` method only describes widgets: it starts no request, timer, subscription or navigation.
- Every asset the code loads (`Image.asset`, `AssetImage`, `rootBundle`) is declared under `flutter: assets:` in `pubspec.yaml`, by its file or by its directory.
