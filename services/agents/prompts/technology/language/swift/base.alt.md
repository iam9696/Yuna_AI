# Technology: Swift

Constraints for code written in Swift:
- An optional is opened through `if let`, `guard let`, `??` or optional chaining; outside tests, no force unwrap (`!`), `try!` or `as!` is written.
- Whatever passes between tasks and actors is `Sendable`, and compiling in the Swift 6 language mode raises no data-race diagnostic.
- Interface updates run isolated to the main actor, with `@MainActor` on the types that keep interface state.
- A data type starts as a struct; it becomes a class only for identity, reference semantics, inheritance or Objective-C interoperability.
- When an object keeps an escaping closure, itself or through something it owns, that closure captures `self` as `[weak self]` or `[unowned self]`.
- `UpperCamelCase` names types and protocols; `lowerCamelCase` names functions, properties, variables, constants and enum cases.
