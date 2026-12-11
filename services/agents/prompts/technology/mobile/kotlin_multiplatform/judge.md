# Technology: Kotlin Multiplatform review

A module built with Kotlin Multiplatform is defective when:
- a file in `commonMain` imports a platform API (`java.*`, `android.*`, `platform.*`) or a library that is not multiplatform;
- an `expect` declaration lacks an `actual` declaration with the same package and name in the source set of one of the module's targets;
- a dependency is declared in a source set other than the one that uses it, or `commonMain` declares a library that does not publish every target of the module;
- the code declares an `expect` or `actual` class instead of using `expect` functions and properties or a `commonMain` interface implemented per platform.
