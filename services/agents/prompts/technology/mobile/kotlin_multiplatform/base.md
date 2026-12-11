# Technology: Kotlin Multiplatform

Constraints for modules built with Kotlin Multiplatform:
- Code in `commonMain` uses only the Kotlin common standard library and multiplatform libraries; it imports no platform API (`java.*`, `android.*`, `platform.*`).
- Every `expect` declaration has a matching `actual` declaration, with the same package and name, in the source set of each target the module declares.
- Each dependency is declared in the source set that uses it: `commonMain` declares only multiplatform libraries that publish every target of the module, and platform-only libraries go in the platform source sets.
- Platform behavior reaches common code through `expect` functions and properties or through a `commonMain` interface implemented per platform; `expect` and `actual` classes, which are in Beta, are not used.
