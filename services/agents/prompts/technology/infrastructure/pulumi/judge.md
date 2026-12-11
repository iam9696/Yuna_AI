# Technology: Pulumi review

A Pulumi program is defective when:
- it reads, concatenates or stringifies an `Output` outside `apply`, `pulumi.interpolate` or `pulumi.all`;
- it constructs a resource inside an `apply` callback;
- a secret enters as plain configuration or as a literal instead of as secret configuration or through `pulumi.secret`;
- a resource whose name, parent or type changed lacks an `aliases` entry for its old identity, so the preview replaces it;
- two resources of the same type in the stack share a logical name.
