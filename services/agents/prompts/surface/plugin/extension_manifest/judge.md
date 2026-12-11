# Surface: Extension Manifest review

An extension manifest is defective when:
- it lacks the identifier, the display name or the version, or a published change keeps the previous version;
- it declares no range of host versions, or the extension calls a host interface missing from a version inside the range;
- it loads the extension at every start of the host when the extension has nothing to do then, or on events broader than those it handles;
- a file, command or setting it declares does not exist in the extension;
- it requests a permission the extension does not use.
