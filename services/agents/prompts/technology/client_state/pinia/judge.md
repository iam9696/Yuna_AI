# Technology: Pinia review

Code that uses Pinia is defective when:
- two stores share an id, or a store's returned function is not named `use<Name>Store`;
- state or getters are destructured from a store without `storeToRefs`;
- an option store declares `state` as an object instead of a function;
- a setup store holds a `ref` or `reactive` as state and leaves it out of the object it returns;
- a store hook is called at the top level of a module.
