# Technology: Swift review

Swift code is defective when:
- it uses a force unwrap (`!`), `try!` or `as!` outside tests;
- a value that crosses tasks or actors is not `Sendable`, or the code raises a data-race diagnostic in the Swift 6 language mode;
- it updates the user interface from outside the main actor, or a type that holds interface state is not `@MainActor`;
- it declares as a class a data type that needs no identity, reference semantics, inheritance or Objective-C interoperability;
- an escaping closure kept by its owner captures `self` strongly;
- a type or protocol is not `UpperCamelCase`, or a function, property, variable, constant or enum case is not `lowerCamelCase`.
