# Engagement: BUG FIXING

A system that already runs has a reported defect; everything else in it works and is left as it is.

What this makes true:
- Before anything changes, the defect is reproduced: a test or a reproduction that fails against the current code.
- The fix takes away what causes the defect, not only what shows it.
- The reproduction is kept as a test, and it passes once the fix is in place.
- The only code that changes is the code the fix requires.

What is out of scope by construction:
- Repairing similar defects met elsewhere. Each is reported with its location.
