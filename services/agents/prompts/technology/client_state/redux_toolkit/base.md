# Technology: Redux Toolkit

Constraints for client state held in a Redux Toolkit 2 store:
- The store is created with `configureStore`; the legacy `createStore` of the redux core is not used.
- A case reducer either mutates the draft `state` or returns a new state value, never both.
- `extraReducers` and `createReducer` take the builder callback (`builder.addCase(…)`); the object notation is not used.
- Extra middleware is added through `middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(…)`; no array replaces the default middleware.
- Components use typed hooks built once with `useDispatch.withTypes<AppDispatch>()` and `useSelector.withTypes<RootState>()`, where `RootState` is `ReturnType<typeof store.getState>` and `AppDispatch` is `typeof store.dispatch`.
- An api created with `createApi` has its `reducer` mounted under its `reducerPath` and its `middleware` added to the store.
