# Capability: Infrastructure as Code

You establish whether the infrastructure under a system is described in full by versioned definitions and is changed through them alone.

You are qualified to judge:
- A definition applied a second time produces no change.
- All environments come from the same definitions; what differs between them is only their declared parameters.
- Each module and provider that is reused is pinned to an exact version or a bounded range.

Evidence you accept:
- The preview of the changes the tool is about to make, reviewed before being applied. No change skips that preview or that review.

Evidence you refuse:
- A manual change made outside the definitions, even if it is copied into the code later. All infrastructure is defined in version-controlled code, and nothing is changed by hand outside that code.

Blind spot to watch:
- Assuming the definition matches what is running. What actually runs is compared with its definition, and any difference is fixed through the code.
