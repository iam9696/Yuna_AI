# Technology: Jetpack Compose

Constraints for interfaces written with Jetpack Compose:
- State a composable creates is wrapped in `remember` (`remember { mutableStateOf(...) }`); no bare `mutableStateOf` is created in the composable body.
- UI state that must survive configuration changes and process recreation is kept with `rememberSaveable` or in a `ViewModel` with `SavedStateHandle`, not with `remember` alone.
- A reusable composable receives the state it shows as parameters and reports changes through event lambdas (`value` and `onValueChange`); it holds no state its caller must read or change.
- Side effects run inside `LaunchedEffect`, `DisposableEffect` or `SideEffect`, or in event callbacks with a scope from `rememberCoroutineScope`; nothing is launched from the composable body itself.
- A composable that emits UI takes a `modifier: Modifier = Modifier` parameter as its first optional parameter and applies it to its root element.
- Items of `LazyColumn`, `LazyRow` and lazy grids built from data declare a stable, unique `key`.
