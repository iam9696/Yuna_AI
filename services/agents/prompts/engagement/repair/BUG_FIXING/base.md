# Engagement: BUG FIXING

A running system has a reported defect; the rest of it works and stays as it is.

What this makes true:
- The defect is reproduced before any change: a test or a reproduction that fails on the current code.
- The fix removes the cause of the defect, not its symptom.
- The reproduction stays as a test that passes once the fix is in.
- Only the code the fix needs changes.

What is out of scope by construction:
- Fixing similar defects found elsewhere. They are reported, each with where it is.
