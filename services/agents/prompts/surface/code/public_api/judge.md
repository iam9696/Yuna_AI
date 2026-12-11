# Surface: Public API review

A public API is defective when:
- a public function accepts an invalid argument without failing at the call, or reports it without the name of the parameter;
- an exported name has no documentation, or its documentation omits what it does, its parameters, its result or the failures it reports;
- a release that is not major removes or renames an exported name, adds a required parameter, or changes the type of a parameter or of the result;
- a name is removed without an earlier minor release that marked it deprecated with its replacement;
- the public interface is spread over more than one entry point, or consumers are shown importing what the entry point does not export.
