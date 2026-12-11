# Technology: Pulumi

Constraints for a program deployed with Pulumi:
- An `Output` becomes another value only through `apply`, `pulumi.interpolate` or `pulumi.all`; no code reads it, concatenates it or turns it into a string directly.
- Every resource is constructed at the top level of the program or of a component; none is constructed inside an `apply` callback.
- Secrets come in as secret configuration values, stored with `pulumi config set --secret` and read through `requireSecret` or `getSecret`, or are wrapped in `pulumi.secret`; a secret is never plain configuration or a literal.
- When the code changes a resource's name, parent or type, the `aliases` option names its previous identity, and the existing resource stays instead of being replaced.
- No two resources of the same type in the stack share a logical name.
