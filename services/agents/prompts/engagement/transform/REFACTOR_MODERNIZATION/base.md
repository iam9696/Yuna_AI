# Engagement: REFACTOR MODERNIZATION

Working code that already runs is being restructured or brought to a current form; what it does stays, and how it is built changes.

What this makes true:
- Observable behavior is the same before and after. Only the internal structure changes.
- The behavior kept is the one the code has today, including what looks like a bug. A suspected bug is recorded, not fixed.
- An export that other code consumes is not removed or renamed. The new form is added beside the old one, and the old one keeps working until its consumers move.
- The new form replaces the old one piece by piece; at every step old and new coexist and the project works.

What is out of scope by construction:
- New features, however small. Restructuring and adding behavior are separate changes.
- Restructuring code the input does not name. A weakness noticed elsewhere is recorded, not reworked.
