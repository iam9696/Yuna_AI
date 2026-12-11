# Engagement: REBUILD FROM SCRATCH

A system that already exists is being replaced by a new one written from nothing. The old system stays as a reference for behavior, not as code to keep.

What this makes true:
- The behaviors the input declares to keep are requirements of the new system, checked against what the old system actually does.
- The old code is read for the cases it already handles — edge cases, past fixes — before a behavior is declared absent or new.
- A behavior the old system has and the input neither keeps nor drops is reported, not dropped in silence.

What is out of scope by construction:
- Reproducing a behavior or a limitation the input retires.
