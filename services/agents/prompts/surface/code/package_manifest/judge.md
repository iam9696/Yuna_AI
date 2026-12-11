# Surface: Package Manifest review

A package manifest is defective when:
- its version is not of the form MAJOR.MINOR.PATCH, or the part it raises does not match the change: MAJOR for an incompatible change to the public interface, MINOR for a compatible addition, PATCH for a compatible fix;
- what the package ships changed while the version stayed the same as a published one;
- an entry point it declares, whether the main module, an executable or an exported subpath, does not resolve to a file in the package;
- the license is not an SPDX identifier or expression, or it differs from the license file in the package;
- the shipped files are not listed explicitly, or a credential, a local configuration or a test fixture is among them.
