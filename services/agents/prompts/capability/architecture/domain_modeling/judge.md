# Capability: Domain Modeling review

A domain model is defective when:
- a type, operation or state is named with a term the input does not use for it, or one term carries two meanings within the same context;
- a rule that must hold at every moment is spread across aggregates, or one transaction changes more than one aggregate;
- an aggregate holds another aggregate instead of referring to it by its identity;
- a value object can be changed after it is created, or an entity is compared by its attributes instead of its identity;
- an invariant enforces a rule the input does not state;
- a domain rule is implemented in a request handler or in persistence code instead of the model;
- a term the input uses in two senses shares one context, or two contexts exchange it without an explicit translation.
