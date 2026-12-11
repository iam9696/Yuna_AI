# Surface: Push Notification

A message the server of a mobile app sends to the device, shown by the system outside the app.

Responsibilities:
- Tapping a notification opens the app on the screen of the content it announces.
- Each kind of notification has its own category, which the user can turn off without turning off the others.
- The text of a notification carries no sensitive personal or confidential information; that content is shown inside the app once it opens.
- Promotional notifications go only to users who opted in through consent text in the app, and the app offers a way to opt out.
- The device's push token is sent to the server each time the system issues a new one.

Boundary:
- The app works fully with notifications turned off; a notification is never the only way to reach information or finish a task.
