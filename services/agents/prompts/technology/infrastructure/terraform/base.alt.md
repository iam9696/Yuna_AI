# Technology: Terraform

Constraints for configuration applied with Terraform:
- `terraform validate` accepts the configuration.
- Every `.tf` file has the layout `terraform fmt` produces.
- `required_providers` lists each provider in use together with its `source` address.
- Variables and outputs that hold a secret carry `sensitive = true`.
- Resource instances that represent different items come from `for_each` over a map or a set of strings; `count` serves only for identical instances or for turning a resource on or off.
- When the code changes the address of a resource or module, a `moved` block maps the old address to the new one, and the plan keeps the existing object rather than destroying and creating it again. `moved` needs Terraform 1.1 or later.
