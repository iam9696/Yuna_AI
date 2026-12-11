# Surface: State Store

The client state shared by several regions of the screen, which they read and change.

Responsibilities:
- The store keeps only what no other state can produce; anything derivable is computed at read time.
- A piece of data has a single home; no second copy is kept that could fall out of step with it.
- The state is changed by declared actions alone; nothing that reads it modifies it directly.
- The functions that produce the next state cause no side effects: no requests, no timers, no randomness.

Boundary:
- What the store keeps is plain data that serializes: never functions, class instances or unresolved promises.
- State used by one component remains inside it; the store holds only what several regions share.
