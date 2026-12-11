# Surface: Push Notification

A message that a mobile app's server delivers to the device and that the system displays outside the app.

Responsibilities:
- A tap on a notification takes the user into the app at the screen of what the notification announces.
- Every kind of notification belongs to a category of its own, and the user can switch it off while keeping the rest.
- No sensitive personal or confidential information appears in a notification's text; the app shows that content after it opens.
- A promotional notification is sent only to a user who accepted it through consent text in the app, and the app gives a way to stop receiving them.
- Whenever the system issues a new push token for the device, the token goes to the server.

Boundary:
- With notifications off, the whole app still works; no information or task can be reached only through a notification.
