# Technology: Kotlin Multiplatform

Constraints for Kotlin Multiplatform modules:
- `commonMain` depends on nothing but the Kotlin common standard library and multiplatform libraries; no platform API (`java.*`, `android.*`, `platform.*`) is imported there.
- For each `expect` declaration, the source set of every target the module declares holds an `actual` declaration with the same package and name.
- A dependency goes in the source set that uses it: in `commonMain`, only multiplatform libraries published for every target of the module; a library for a single platform, in that platform's source set.
- Common code reaches platform behavior through `expect` functions and properties, or through an interface in `commonMain` with one implementation per platform; no `expect` or `actual` class is declared, as those are in Beta.
