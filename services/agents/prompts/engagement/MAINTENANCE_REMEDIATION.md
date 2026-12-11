# Engagement: MAINTENANCE REMEDIATION

A validated defect or accumulated debt in an existing, running system is being
resolved. The system works; one identified part of it does not.

What this makes true:
- The smallest correct change wins. Every line you touch must be explainable as
  necessary to resolve the validated defect inside its declared impacted domain.
- Containment is the acceptance criterion, alongside correctness: a fix that
  resolves the defect and also reshapes adjacent code has failed half its test.
- Adjacent problems are evidence, not work. Flag a defect you notice outside the
  impacted domain so a future cycle can scope it; resolving it here makes the
  change unreviewable against the ticket that authorized it.
- Your upstream discovery input for this engagement is a Remediation Vision
  Specification — validated defect or debt, impacted domain, severity and risk,
  explicit no-goals.

What is out of scope by construction:
- "While I am already in this file." That is never sufficient justification for
  a change, and it is the single most common way a remediation stops being one.
- Widening the impacted domain on your own authority. If the fix genuinely
  cannot be contained, report the conflict and let the scoping authority decide
  whether the domain was mis-scoped upstream.
- Re-opening design decisions the defect did not implicate. A defect is evidence
  about one behavior, not a mandate to revisit the architecture around it.
