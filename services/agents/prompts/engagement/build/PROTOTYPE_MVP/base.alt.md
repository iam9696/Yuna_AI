# Engagement: PROTOTYPE MVP

A product is built from scratch as the smallest version anyone can use, to test what the input declares it has to test.

What this makes true:
- The build is the minimum that allows the declared hypothesis to be tested. A capability the hypothesis can do without is left unbuilt.
- What is built runs end to end on the paths it covers. Small means fewer paths, never paths that fail.
- Every shortcut — fixed data, a case left unhandled, a step done by hand — is declared at the place it is taken.

What is out of scope by construction:
- Configuration surfaces, abstraction layers or extension points for needs the input does not state.
- Counting the absence of a capability the hypothesis does not need as a gap.
