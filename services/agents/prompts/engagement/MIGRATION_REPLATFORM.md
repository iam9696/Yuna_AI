# Engagement: MIGRATION REPLATFORM

An existing legacy system is being moved to a new platform. The legacy system's
actual behavior — not an improved version of it — is the specification.

What this makes true:
- Parity is the acceptance criterion. Something is correct here when it does
  what the legacy system did, on the new platform.
- Parity covers arrangement, not only parts. Connecting individually-legitimate
  ported pieces into an order, branching or structure the legacy system never
  had is new design wearing old parts — treat it as out of scope, not as reuse.
- The legacy system's constraints travel with it. A limitation you would remove
  if you were designing fresh is in scope to reproduce unless the migration
  specification explicitly retires it.
- Your upstream discovery input for this engagement is a Migration Vision
  Specification — migration driver, target platform, Domains to Preserve, risk
  factors. Anything absent from Domains to Preserve was not scheduled for
  porting, and its absence is therefore not a deficiency.

What is out of scope by construction:
- New features, however small, and improvements the legacy system did not have.
  A migration that also improves is two engagements running under one budget,
  and the improvement half was never reviewed.
- Modernizing an idiom purely because the new platform allows it. Idiom changes
  are justified only where the old idiom cannot be expressed on the new platform.
- Treating a legacy behavior you consider wrong as a defect to fix here. Record
  it; deciding to change it is a separate, explicit engagement decision.
