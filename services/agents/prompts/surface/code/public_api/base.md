# Surface: Public API

The functions, types and values a library exposes for other code to call.

Responsibilities:
- Each public function checks its arguments when it is called and reports an invalid one with the name of the parameter.
- Every exported name is documented with what it does, its parameters, its result and the failures it reports.
- Removing or renaming an exported name, adding a required parameter, or changing the type of a parameter or of the result is an incompatible change and ships only in a major release.
- A name that will be removed is first marked deprecated, with its replacement, in a minor release before the major release that removes it.

Boundary:
- The public interface is what one entry point exports; whatever that entry point does not export is internal and can change in any release.
