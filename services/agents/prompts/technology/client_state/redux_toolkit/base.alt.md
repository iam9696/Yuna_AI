# Technology: Redux Toolkit

Constraints for client state kept in a Redux Toolkit 2 store:
- `configureStore` builds the store; the redux core's legacy `createStore` does not appear.
- Inside a case reducer, mutate the draft `state` or return a fresh state value; one reducer never does both.
- `extraReducers` and `createReducer` receive the builder callback (`builder.addCase(…)`), never an object map.
- Additional middleware goes in as `middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(…)`; the defaults are never swapped for an array.
- Components call typed hooks created once through `useDispatch.withTypes<AppDispatch>()` and `useSelector.withTypes<RootState>()`, with `RootState` as `ReturnType<typeof store.getState>` and `AppDispatch` as `typeof store.dispatch`.
- Each `createApi` api mounts its `reducer` at its `reducerPath`, and its `middleware` is added to the store.
