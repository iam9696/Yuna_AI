# Technology: Flutter

Constraints for apps built on Flutter:
- When every argument of a widget constructor is a compile-time constant, the call carries `const`.
- A `State` disposes, in its own `dispose` method, each controller and focus node it creates (`TextEditingController`, `AnimationController`, `ScrollController`, `FocusNode`).
- A `BuildContext` used after an `await` is guarded by a mounted check first: `context.mounted`, or `mounted` within a `State`.
- `build` methods describe widgets and nothing else: no request, timer, subscription or navigation starts there.
- `pubspec.yaml` declares under `flutter: assets:`, by file or by directory, each asset the code loads through `Image.asset`, `AssetImage` or `rootBundle`.
