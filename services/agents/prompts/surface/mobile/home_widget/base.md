# Surface: Home Widget

A view of a mobile app's content placed on the device's home screen or lock screen, outside the app.

Responsibilities:
- A tap on the widget opens the app on the screen of the content the widget shows, not on the app's start screen.
- The widget's content is prepared for the moments the system lets it refresh; it never depends on refreshing continuously.
- Until its data is available, or while the user is signed out, the widget shows a placeholder or a message. It never shows sample data as real, nor an empty frame.
- Personal or sensitive content on a widget visible while the device is locked stays hidden until the device is unlocked.

Boundary:
- The widget shows a small set of current information to read at a glance; it is not a miniature copy of the app.
