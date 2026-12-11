# Surface: Navigation Stack

The pile of screens a mobile app holds while the user moves down its hierarchy and back up.

Responsibilities:
- Each screen opened goes on top of the stack; back takes the top screen off and reveals the one under it.
- Inside the app, the on-screen back control and the system back lead to the same place, and the on-screen control never takes the user out of the app.
- A screen hidden by another one holds on to its state, such as scroll position, typed text and selection, and shows it unchanged when the user comes back.
- Before input that was not saved is thrown away by leaving a screen, the user is asked.

Boundary:
- A task that stands on its own, such as writing a message or creating an item, opens as a modal with explicit done and cancel controls; moving deeper into the hierarchy goes on the stack.
