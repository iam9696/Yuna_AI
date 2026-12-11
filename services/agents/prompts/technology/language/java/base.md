# Technology: Java

Constraints for Java source files:
- A class that overrides `equals` also overrides `hashCode`, and equal objects return the same hash code.
- Every method that overrides or implements a supertype method carries `@Override`.
- Generic types are used with their type arguments; no raw type such as `List` or `Map` appears without them.
- Strings and other objects are compared for value with `equals` or `Objects.equals`; `==` compares only primitives, enum constants and deliberate identity.
- A method that returns a collection or an array returns an empty one, never `null`, when it has nothing to return.
- No `catch` block is empty: a caught exception is handled, rethrown or wrapped, or the block states why ignoring it is safe and names the variable `ignored`.
