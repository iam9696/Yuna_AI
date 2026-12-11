# Surface: System Notification

A message that a desktop application passes to the operating system, which displays it outside the application's windows.

Responsibilities:
- The notification tells what happened and what it is about, and reads on its own without the application being opened.
- When the user activates it, the application comes forward on the item it refers to.
- A newer notification about the same item takes the place of the earlier one; the two are not stacked side by side.

Boundary:
- While the application's window is in front, its own interface carries what happens: notifications go out only for events the user needs to learn about while the application is not in front.
