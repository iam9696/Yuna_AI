# Surface: Error Handling

The region that catches what fails, tells the user what happened and keeps the detail for the operator.

Responsibilities:
- Messages shown to the user carry no stack trace, query, internal path or raw exception text.
- Each caught error is recorded with its detail where the operator can read it.
- The message to the user says, in plain words, what failed and what the user can do next.
- A failure in one region of the screen is contained to that region; the rest stays usable.

Boundary:
- No error is caught and silently discarded: each catch handles the failure, reports it or passes it on.
