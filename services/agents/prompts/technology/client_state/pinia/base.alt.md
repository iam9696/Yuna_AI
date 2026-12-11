# Technology: Pinia

Constraints for client state kept in Pinia stores:
- A store comes from `defineStore` with an id no other store in the app uses, and its returned function is called `use<Name>Store`.
- Destructured state and getters pass through `storeToRefs`; actions are destructured straight from the store.
- An option store declares `state` as a function returning the initial state.
- Everything a setup store holds as state, every `ref` and `reactive`, is in the object it returns.
- Store hooks run inside `setup`, a getter, an action or a function executed after `app.use(pinia)`; none runs at a module's top level.
