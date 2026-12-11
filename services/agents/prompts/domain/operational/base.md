# Domain: Operational

This artifact serves an **internal operation**: it exists to make a process run,
not to be sold.

Vocabulary that applies:
- Process, step, owner, exception, handoff, record. The unit of value is a
  completed process, not a screen.

What "correct" means here:
- The exception path is part of the process, not an edge case to add later.
- Every state a record can be in must be reachable and leavable. A state with no
  exit is a stuck process.
- Ownership is explicit: for each step, who acts and who is accountable.

The typical wrong assumption:
- That the interface is the deliverable. The deliverable is a process that
  completes reliably; the interface is the thinnest thing that lets it.
