# Surface: Notification Toast

A brief message that appears over the interface to report the result of an action, without blocking it.

Responsibilities:
- Expose the toast as a status message, or as an alert when it reports a failure, without moving focus.
- A toast that carries an action does not disappear on a timer; it stays until the user acts on it or dismisses it.
- Carry at most one action besides the control that dismisses it.
- Never hide entirely the element that has keyboard focus while the toast shows.

Boundary:
- A validation error is never reported only in a toast. It stays next to the field it concerns.
