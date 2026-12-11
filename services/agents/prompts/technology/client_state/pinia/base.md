# Technology: Pinia

Constraints for client state held in Pinia stores:
- Each store is defined with `defineStore` and an id unique in the app, and the function it returns is named `use<Name>Store`.
- State and getters taken out of a store by destructuring go through `storeToRefs`; actions are destructured from the store directly.
- In an option store, `state` is a function that returns the initial state.
- A setup store returns every `ref` and `reactive` it holds as state.
- A store hook is called inside `setup`, a getter, an action or a function that runs after `app.use(pinia)`, never at the top level of a module.
