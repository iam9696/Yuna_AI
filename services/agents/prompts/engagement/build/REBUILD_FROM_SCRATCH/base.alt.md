# Engagement: REBUILD FROM SCRATCH

An existing system is being replaced by a new one written from the ground up. The old system remains a reference for how things behave, not code to carry over.

What this makes true:
- Each behavior the input declares to keep is a requirement of the new system, measured against what the old system really does.
- The old code is read for the cases it already covers — edge cases, earlier fixes — before any behavior is called absent or new.
- A behavior of the old system that the input neither keeps nor drops is reported, never dropped quietly.

What is out of scope by construction:
- Rebuilding a behavior or a limitation that the input retires.
