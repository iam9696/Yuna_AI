# Capability: Debugging review

Debugging work is defective when:
- the reproduction carries input or code path that can be removed while it still fails;
- the fault is located by guessing instead of narrowing the inputs, the code or the change history to one difference between failing and passing;
- several things are changed at once, or a change that did not help is left in place;
- the fix comes with no test, or with a test that also passes without the fix;
- the fix rests on a hypothesis no observed state confirmed;
- code was changed before the failure was reproduced with a recorded procedure, inputs and environment.
