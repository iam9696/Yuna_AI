# Surface: Deep Link

An address from outside the app, such as a web link, a notification or another app, that opens a given screen inside it.

Responsibilities:
- A web address that opens the app is verified by the domain that publishes it. A link with a custom scheme carries no token, code or secret.
- Every part of a link is validated as untrusted input before it selects a screen. A link performs no change, such as a purchase, a deletion or a message sent, without the user confirming it on the screen it opens.
- A link to a screen deep in the app builds the path the user would have navigated to reach it, and back leads to that screen's parent, not out of the app.

Boundary:
- Each web address the app claims is also a working web page for users who do not have the app.
