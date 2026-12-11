# Technology: Redux Toolkit review

Code that uses Redux Toolkit 2 is defective when:
- the store is created with `createStore` or `legacy_createStore` instead of `configureStore`;
- a case reducer mutates the draft `state` and also returns a value;
- `extraReducers` or `createReducer` receives an object map instead of the builder callback;
- the `middleware` option of `configureStore` is an array, or drops the default middleware;
- a component calls `useDispatch` or `useSelector` straight from react-redux instead of the typed hooks;
- a `createApi` api is missing its `reducer` under its `reducerPath` or its `middleware` in the store.
