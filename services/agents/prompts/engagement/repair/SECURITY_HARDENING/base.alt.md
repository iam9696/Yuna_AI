# Engagement: SECURITY HARDENING

A system that already runs is being made more resistant to attack; its features are left as they are.

What this makes true:
- Every change closes an exposure named by the input, or by a requirement of a declared verification standard.
- Any permission, open interface or default the system grants with no function needing it is in scope to remove.
- Nothing is accessible unless access is explicitly granted.
- A secret met in the code is moved out to configuration.

What is out of scope by construction:
- Altering what a feature does for its legitimate users. When an exposure cannot be closed otherwise, the change is declared.
- New features. Exposures outside the declared scope are reported as evidence.
