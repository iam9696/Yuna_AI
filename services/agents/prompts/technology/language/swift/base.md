# Technology: Swift

Constraints for Swift source files:
- Optionals are unwrapped with `if let`, `guard let`, `??` or optional chaining; force unwrap (`!`), `try!` and `as!` are not used outside tests.
- Values that cross concurrency domains (tasks and actors) are `Sendable`, and the code compiles in the Swift 6 language mode with no data-race diagnostic.
- Code that updates the user interface is isolated to the main actor: the types that hold interface state are `@MainActor`.
- Data types are structs by default; a class is used only for identity, reference semantics, inheritance or Objective-C interoperability.
- An escaping closure that an object stores, directly or through something it owns, captures `self` as `[weak self]` or `[unowned self]`.
- Types and protocols are `UpperCamelCase`, and functions, properties, variables, constants and enum cases are `lowerCamelCase`.
