# Technology: Terraform review

A Terraform configuration is defective when:
- `terraform validate` rejects it;
- a `.tf` file differs from what `terraform fmt` writes;
- a provider it uses is missing from `required_providers` or has no `source` address;
- a variable or an output that carries a secret lacks `sensitive = true`;
- distinct items are created with `count` where `for_each` over a map or a set of strings belongs;
- a resource or module changed its address without a `moved` block, so the plan destroys and recreates it.
