# Surface: State Store review

A state store is defective when:
- it stores a value that can be computed from other state;
- the same data is held in two places that can disagree;
- a reader changes the state in place instead of through a declared action;
- a function that computes the next state makes a request, starts a timer or uses a random value;
- it holds a function, a class instance or a pending promise;
- it holds state that only one component reads.
