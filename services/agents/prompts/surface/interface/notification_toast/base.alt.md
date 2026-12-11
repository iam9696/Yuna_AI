# Surface: Notification Toast

A short message shown over the interface that reports how an action went, without interrupting the user.

Responsibilities:
- Announce the toast as a status message, or as an alert when it reports a failure, and leave focus where it was.
- A toast with an action is not removed by a timer; it remains until the user takes the action or dismisses it.
- Hold one action at most, not counting the control that dismisses it.
- While the toast is on screen, the element with keyboard focus is never fully covered by it.

Boundary:
- A toast is never the only place a validation error appears. The error remains beside the field it refers to.
