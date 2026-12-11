# Technology: Java

Constraints for code written in Java:
- Overriding `equals` means overriding `hashCode` too, with the same hash code for objects that are equal.
- `@Override` marks each method that overrides or implements a method of a supertype.
- A generic type always comes with its type arguments; a raw `List`, `Map` or similar is never written.
- Value comparison of strings and other objects goes through `equals` or `Objects.equals`; `==` is kept for primitives, enum constants and intended identity checks.
- When there is nothing to return, a method returning a collection or an array gives back an empty one, not `null`.
- Every `catch` block does something: it handles, rethrows or wraps the exception, or it says why ignoring it is safe and calls the variable `ignored`.
