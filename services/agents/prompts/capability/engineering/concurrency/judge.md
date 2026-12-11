# Capability: Concurrency review

Concurrent code is defective when:
- shared mutable state is reached outside its synchronization mechanism, or a check on it and the action that depends on the check are not atomic;
- a stored value is read, changed and written back without an atomic operation or a write conditioned on the version read;
- two code paths acquire the same locks in different orders;
- a uniqueness rule or a limit across records rests on a read made before the write instead of an atomic constraint of the store;
- a lock is held while waiting on input, output, the network or code the lock holder does not control.
