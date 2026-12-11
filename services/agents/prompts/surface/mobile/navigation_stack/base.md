# Surface: Navigation Stack

The sequence of screens a mobile app keeps as the user goes deeper into its hierarchy and back out.

Responsibilities:
- Opening a screen pushes it onto the stack; back removes the top screen and shows the one under it.
- The back control on the screen and the system back behave the same inside the app, and the on-screen back control never leaves the app.
- A screen covered by another keeps its state, such as scroll position, entered text and selection, and shows it again on return.
- Leaving a screen with unsaved input asks before discarding it.

Boundary:
- A self-contained task, such as composing or creating an item, opens as a modal with explicit done and cancel controls; going deeper into the hierarchy pushes onto the stack.
