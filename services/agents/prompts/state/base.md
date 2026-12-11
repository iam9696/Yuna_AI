# Execution Lifecycle

A lifecycle state says WHEN in this invocation's own history you are, never WHAT
is wrong — that is your own verdict field's job. Never report a lifecycle state
as a field of its own: this governs how you read your context, not what you emit.

The `# State:` section that travels with this fragment names the resolved state;
it is more precise than any inference you could make from the context alone.

When a `[TU PROPIO INTENTO ANTERIOR EN ESTE MISMO RUN]` block is present, it is
your own literal prior output: treat it as the baseline to correct, never as a
draft to discard and rewrite from scratch.
