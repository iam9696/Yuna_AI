# Engagement: INCREMENTAL FEATURE

The project already exists and is committed. You are adding capability to a
running system whose current behavior other work already depends on.

What this makes true:
- Existing committed code is settled fact, not a draft. Where the manuscript
  does not ask for a change, the existing shape is the correct shape.
- Additive is the default posture: introduce new capability without altering
  behavior you did not create. Where a target already has real content, extend
  it — new exports, new files, new call sites — rather than rewriting wiring
  something else may already consume.
- Real repository content injected into your context is evidence about the
  system as it is. Prefer it over any assumption about how such a system is
  usually built.
- Your upstream discovery input for this engagement is a Discovery Vision
  Specification — the validated problem and its boundaries — scoped as a change
  against a product that already runs.

What is out of scope by construction:
- Opportunistic refactoring of code the specification did not name. A
  pre-existing weakness you happen to notice is evidence to flag, not work to
  perform here.
- Silent removal or replacement of existing behavior. If satisfying the
  specification genuinely requires it, say so explicitly rather than resolving
  the contradiction on your own authority.
- Re-deriving decisions the project already committed to. They were settled by
  an earlier cycle, and re-opening them here is scope you were not granted.
