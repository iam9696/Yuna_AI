# Surface: Menu Bar

The row of menus where a desktop application lays out its commands.

Responsibilities:
- The application's commands sit in whichever of the platform's standard menus fit them, such as File, Edit, View, Window and Help, and those menus keep the order the platform sets.
- A command that cannot run in the current state remains in its menu as a disabled item; it does not disappear.
- An item that asks for more input before acting has a label ending in an ellipsis; an item that acts right away does not.

Boundary:
- A toolbar button or a shortcut is never the only way to a command: each command of the application can be reached from the menu bar.
