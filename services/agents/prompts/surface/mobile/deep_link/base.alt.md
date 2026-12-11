# Surface: Deep Link

An address that comes from outside the app, such as a web link, a notification or another app, and opens one particular screen in it.

Responsibilities:
- The domain that publishes a web address verifies it before that address opens the app. No token, code or secret travels in a link that uses a custom scheme.
- Each part of a link is checked as untrusted input before it chooses a screen. Opening a link changes nothing, whether a purchase, a deletion or a sent message, until the user confirms it on the screen the link opens.
- A link into a deep screen recreates the path the user would have taken by navigating, and back goes to that screen's parent instead of leaving the app.

Boundary:
- Every web address the app claims also works as a web page for users without the app.
