# Surface: Error Reporting

How a library or a tool tells the code or the person that called it that something failed.

Responsibilities:
- Each kind of failure a caller may handle differently carries a stable code or type that changes only in a major release; telling kinds apart never requires reading the message text.
- The message says what failed, on which input, and what the caller can do next.
- The error carries the values that caused the failure, except credentials and personal data.
- A failure from an internal dependency is reported in the terms of this code's own interface, with the original error kept attached as its cause.

Boundary:
- A failure the caller can recover from is returned or raised to the caller; the code never ends the process for it.
