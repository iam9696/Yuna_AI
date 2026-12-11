# Technology: Jetpack Compose review

An interface written with Jetpack Compose is defective when:
- a composable body creates a `mutableStateOf` or derived state without `remember`;
- UI state that must survive configuration changes or process recreation is kept with `remember` alone, without `rememberSaveable` or a `ViewModel` with `SavedStateHandle`;
- a reusable composable holds state its caller must read or change instead of receiving it as parameters and reporting changes through event lambdas;
- a coroutine, listener or other side effect is started from the composable body instead of `LaunchedEffect`, `DisposableEffect`, `SideEffect` or an event callback with a `rememberCoroutineScope` scope;
- a composable that emits UI has no `modifier: Modifier = Modifier` parameter as its first optional parameter, or does not apply it to its root element;
- items of a `LazyColumn`, `LazyRow` or lazy grid built from data declare no stable, unique `key`.
