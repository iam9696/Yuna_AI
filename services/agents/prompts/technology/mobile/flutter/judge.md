# Technology: Flutter review

An app written with Flutter is defective when:
- a widget constructor call with only compile-time constant arguments is written without `const`;
- a controller or focus node a `State` creates (`TextEditingController`, `AnimationController`, `ScrollController`, `FocusNode`) is not disposed in that `State`'s `dispose` method;
- a `BuildContext` is used after an `await` without a `context.mounted` or `mounted` check first;
- a `build` method starts a request, a timer, a subscription or a navigation;
- the code loads an asset through `Image.asset`, `AssetImage` or `rootBundle` that `pubspec.yaml` does not declare under `flutter: assets:`.
