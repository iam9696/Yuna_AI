# Surface: Public API

The set of functions, types and values that a library offers to the code that uses it.

Responsibilities:
- A public function validates its arguments at the moment of the call, and an invalid one is reported with its parameter's name.
- Each exported name has documentation stating what it does, its parameters, its result and the failures it can report.
- Dropping or renaming an exported name, adding a required parameter, or changing a parameter's or the result's type counts as an incompatible change, released only in a major version.
- Before a major release removes a name, an earlier minor release marks it deprecated and names what replaces it.

Boundary:
- The public interface is exactly what a single entry point exports; everything else is internal and may change in any release.
