# Surface: Type Definitions review

Type definitions are defective when:
- the type checker reports an error in them;
- an exported declaration uses the unchecked type that accepts any value, or gives a value of unknown shape a type that allows its use without narrowing;
- a parameter, property or result that may be absent or null has a type that does not say so;
- a release that is not major changes a published declaration in a way that breaks code written against it;
- a name the implementation exports has no declared type, or a declaration describes a name the implementation does not export.
