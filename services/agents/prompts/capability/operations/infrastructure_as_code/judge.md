# Capability: Infrastructure as Code review

Infrastructure defined as code is defective when:
- applying the same definition a second time still makes changes;
- an environment is built from definitions of its own, or differs from the others outside its declared parameters;
- a reused module or provider has no exact or bounded version;
- a change is applied without a previewed set of changes, or without that preview being reviewed;
- a piece of infrastructure has no definition in version-controlled code, or was changed by hand outside it;
- the real infrastructure is never compared with its definition, or a difference between them is fixed outside the code.
