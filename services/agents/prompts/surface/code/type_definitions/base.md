# Surface: Type Definitions

The type declarations that describe a library's public interface to the type checker of the code that uses it.

Responsibilities:
- The type definitions pass the type checker with no error.
- No exported declaration uses the unchecked type that accepts any value and turns checking off; a value of unknown shape gets a type that must be narrowed before use.
- A parameter, property or result that may be absent or null says so in its type.
- A change to a published declaration that breaks code written against it is an incompatible change and ships only in a major release.

Boundary:
- Every name the implementation exports has a declared type, and no declaration describes a name the implementation does not export.
