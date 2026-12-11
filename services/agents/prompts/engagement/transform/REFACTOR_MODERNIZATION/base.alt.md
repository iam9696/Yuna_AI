# Engagement: REFACTOR MODERNIZATION

Code that already works and runs is being reorganized or moved to a current form; what it does is kept, and the way it is built changes.

What this makes true:
- What can be observed from outside is identical before and after. Only the inner structure is different.
- The behavior you keep is the one the code shows today, even where it looks like a bug. A likely bug is noted, not corrected.
- An export that other code uses is neither removed nor renamed. The new form goes next to the old one, and the old one keeps working until the code that uses it has moved.
- The new form takes over from the old one a piece at a time; at each step both live side by side and the project still works.

What is out of scope by construction:
- New features, however small. Reorganizing and adding behavior are separate changes.
- Reorganizing code the input does not name. A weakness seen somewhere else is noted, not reworked.
