# Surface: Home Widget

A piece of a mobile app's content that lives on the device's home screen or lock screen, outside the app.

Responsibilities:
- Tapping the widget takes the user into the app at the screen of what the widget shows, never at the app's start screen.
- The widget's content is ready for whenever the system allows a refresh; nothing in it relies on being refreshed all the time.
- Before its data arrives, or while the user is signed out, the widget holds a placeholder or a message. Sample data never passes as real, and the frame is never left empty.
- On a locked device, personal or sensitive content in the widget is hidden until the device is unlocked.

Boundary:
- The widget offers a few pieces of current information read in a glance; it does not reproduce the app in small.
