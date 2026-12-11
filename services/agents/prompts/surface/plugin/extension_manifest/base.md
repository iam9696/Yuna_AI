# Surface: Extension Manifest

The manifest the host application reads to identify, load and grant capabilities to an extension.

Responsibilities:
- The manifest declares the extension's identifier, its display name and its version, and the version changes with every published change.
- The manifest declares the range of host versions the extension supports, and the extension uses only host interfaces available across that range.
- The manifest declares the narrowest events on which the host loads the extension; the extension is not loaded at every start of the host unless it must act then.
- Every file, command and setting the manifest declares exists in the extension.

Boundary:
- The manifest requests only the permissions the extension uses.
