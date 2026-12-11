# Surface: Error Handling

The region that intercepts failures, informs the user of what happened and keeps the detail for the operator.

Responsibilities:
- What the user reads holds no stack trace, query, internal path or raw exception text.
- Every caught error is logged with its detail in a place the operator reads.
- The user's message states plainly what went wrong and what can be done next.
- A failure stays inside the region of the screen where it happened; everything else keeps working.

Boundary:
- No catch swallows an error in silence: it handles the failure, reports it or passes it on.
