# Technology: Java review

Java code is defective when:
- a class overrides `equals` without overriding `hashCode`, or equal objects can return different hash codes;
- an overriding or implementing method lacks `@Override`;
- a generic type is used raw, without its type arguments;
- strings or other objects are compared for value with `==` or `!=`;
- a method that returns a collection or an array returns `null` for an empty result;
- a `catch` block is empty without saying why ignoring the exception is safe.
