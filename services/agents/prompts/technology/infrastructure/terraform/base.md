# Technology: Terraform

Constraints for a Terraform configuration:
- The configuration passes `terraform validate`.
- The `.tf` files are formatted as `terraform fmt` writes them.
- Every provider the configuration uses is declared in `required_providers` with its `source` address.
- A variable or an output that carries a secret is declared with `sensitive = true`.
- Instances of a resource that stand for distinct items are created with `for_each` over a map or a set of strings; `count` is used only for identical instances or to switch a resource on and off.
- A resource or module whose address changes in the code has a `moved` block from the old address to the new one; the plan keeps the existing object instead of destroying and recreating it. `moved` requires Terraform 1.1 or later.
