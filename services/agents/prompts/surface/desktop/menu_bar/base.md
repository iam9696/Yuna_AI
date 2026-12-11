# Surface: Menu Bar

The row of menus through which a desktop application exposes its commands.

Responsibilities:
- Place the application's commands in the platform's standard menus that fit them, such as File, Edit, View, Window and Help, in the platform's standard order.
- Keep a command that cannot run in the current state in its menu, disabled, instead of hiding it.
- End the label of an item that needs more input before it acts with an ellipsis; an item that acts at once has none.

Boundary:
- No command lives only in a toolbar button or a shortcut: every command of the application is reachable from the menu bar.
