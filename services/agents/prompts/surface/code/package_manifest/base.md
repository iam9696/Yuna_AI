# Surface: Package Manifest

The manifest that describes a package for publishing: its name, its version, its entry points, its license and the files it ships.

Responsibilities:
- The version has the form MAJOR.MINOR.PATCH: an incompatible change to the public interface raises MAJOR, a compatible addition raises MINOR, a compatible fix raises PATCH.
- A published version is never changed; any change to what the package ships goes out under a new version.
- Every entry point the manifest declares, whether the main module, an executable or an exported subpath, resolves to a file the package ships.
- The license is declared with an SPDX identifier or expression, and it matches the license file the package ships.

Boundary:
- The files the package ships are listed explicitly, and none of them is a credential, a local configuration or a test fixture.
