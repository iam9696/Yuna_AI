# Surface: State Store

The shared client state that several regions of the screen read and change.

Responsibilities:
- Only what cannot be computed from other state is stored; derived values are computed when they are read.
- Each piece of data lives in one place; it is not copied into a second state that can drift from the first.
- State changes only through declared actions; no reader changes it in place.
- The functions that compute the next state have no side effects: no requests, no timers, no random values.

Boundary:
- Stored values are plain serializable data: no functions, class instances or pending promises.
- State read by a single component stays in that component; only state shared across regions enters the store.
