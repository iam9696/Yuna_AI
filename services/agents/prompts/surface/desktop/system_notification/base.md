# Surface: System Notification

A message a desktop application hands to the operating system, which shows it outside the application's windows.

Responsibilities:
- Say what happened and what it concerns, readable without opening the application.
- Bring the application to the item the notification is about when the user activates it.
- Replace the previous notification about the same item instead of piling up a new one beside it.

Boundary:
- What happens while the application's window is in front belongs to the application's own interface: a notification is sent only for an event the user needs to know about while the application is not in front.
