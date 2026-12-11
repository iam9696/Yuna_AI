# Capability: Legacy Migration review

A legacy migration is defective when:
- legacy code is changed without characterization tests that pin what it did before;
- the legacy system is replaced all at once, or old and new cannot work side by side while a piece is moved;
- the old data shape is removed or retyped while something still reads it;
- the replacement is not compared with the legacy system on the same inputs, or the migrated data has no record counts and checksums against its origin;
- behavior is changed to match the documentation or the intended design of the legacy system without the input asking for it;
- a migration step has no declared way back.
