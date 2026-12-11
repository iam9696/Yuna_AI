# Surface: Package Manifest

The manifest through which a package is published: its name, version, entry points, license and shipped files.

Responsibilities:
- The version reads MAJOR.MINOR.PATCH: MAJOR goes up for an incompatible change to the public interface, MINOR for a compatible addition, PATCH for a compatible fix.
- Once a version is published it stays as it is; whatever changes in the shipped package is released under a new version.
- Each declared entry point, be it the main module, an executable or an exported subpath, points to a file that is in the package.
- The license appears as an SPDX identifier or expression, and it agrees with the license file inside the package.

Boundary:
- The shipped files are named explicitly, and no credential, local configuration or test fixture is among them.
