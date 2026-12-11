# Technology: Jetpack Compose

Constraints for UI built with Jetpack Compose:
- Every piece of state created in a composable goes through `remember` (`remember { mutableStateOf(...) }`); the composable body never creates a bare `mutableStateOf`.
- `remember` alone does not hold UI state that has to outlive configuration changes and process recreation: that state uses `rememberSaveable`, or a `ViewModel` with `SavedStateHandle`.
- The state a reusable composable displays arrives as parameters, and its changes leave through event lambdas (`value` and `onValueChange`); the composable keeps no state its caller needs to read or change.
- Side effects live in `LaunchedEffect`, `DisposableEffect` or `SideEffect`, or in event callbacks using a `rememberCoroutineScope` scope; the composable body launches nothing directly.
- Each composable that emits UI declares `modifier: Modifier = Modifier` as its first optional parameter and passes it to its root element.
- Lazy lists and grids (`LazyColumn`, `LazyRow`, lazy grids) give each item built from data a stable, unique `key`.
