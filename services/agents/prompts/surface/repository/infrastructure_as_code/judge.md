# Surface: Infrastructure as Code review

Infrastructure as code is defective when:
- a resource the application needs is not declared in the definitions, or exists only through a manual change;
- an environment has its own copy of the definitions instead of the shared set with its parameters;
- the version of the tool, of a provider or of a module is not pinned, or the lock of those versions is not committed;
- a secret value is written in the definitions or their variable files;
- the record of deployed resources is committed, or kept outside a shared remote store with locking.
