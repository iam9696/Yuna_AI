# Technology: Pulumi

Constraints for a Pulumi program:
- A value of type `Output` is turned into another value with `apply`, `pulumi.interpolate` or `pulumi.all`; it is never read, concatenated or converted to a string directly.
- Resources are declared at the top level of the program or of a component, never inside an `apply` callback.
- A secret enters the program as a secret configuration value, set with `pulumi config set --secret` and read with `requireSecret` or `getSecret`, or wrapped with `pulumi.secret`; never as plain configuration or as a literal.
- A resource whose name, parent or type changes in the code declares its old identity in the `aliases` option; the existing resource is kept, not replaced.
- Each resource has a logical name unique among the resources of its type in the stack.
