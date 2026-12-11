# Surface: Extension Manifest

The manifest from which the host application learns who an extension is, when to load it and what it may do.

Responsibilities:
- An identifier, a display name and a version are declared, and every published change comes with a new version.
- The supported range of host versions is declared, and the extension calls no host interface missing from any version in that range.
- The host loads the extension on the narrowest declared events, and only an extension that must act at host start is loaded at every start.
- Each file, command and setting named in the manifest is present in the extension.

Boundary:
- No permission is requested that the extension does not use.
