# Surface: Error Reporting

The way a library or a tool informs its caller, code or person, that an operation failed.

Responsibilities:
- Every kind of failure that a caller may treat differently has a stable code or type, changed only in a major release; no caller has to parse the message text to distinguish kinds.
- The message states what went wrong, with which input, and what the caller can do about it.
- The values that produced the failure travel with the error, leaving out credentials and personal data.
- An error coming from an internal dependency is restated in the terms of this code's own interface, and the original error stays attached as its cause.

Boundary:
- A recoverable failure goes back to the caller as a returned or raised error; the code does not terminate the process over it.
