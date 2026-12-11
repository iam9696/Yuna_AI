# Surface: Type Definitions

The declarations through which a library presents its public interface to the type checker of its consumers.

Responsibilities:
- Type checking the definitions reports no error.
- The unchecked type that admits any value and switches checking off appears in no exported declaration; a value whose shape is unknown is given a type that has to be narrowed before it is used.
- Whenever a parameter, property or result can be absent or null, its type states it.
- Altering a published declaration in a way that breaks code written against it is an incompatible change, released only in a major version.

Boundary:
- Each name exported by the implementation has a declared type, and the declarations describe no name the implementation leaves unexported.
