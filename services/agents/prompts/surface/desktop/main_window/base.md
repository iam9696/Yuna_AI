# Surface: Main Window

The primary window of a desktop application, where the user does the application's main work.

Responsibilities:
- Name the open document or the current view in the window title.
- Reopen at the size and position the window had when it closed, moved inside the visible screen area when that area has changed.
- Resize freely; down to the minimum size, every control stays visible or reachable by scrolling.
- Keep responding to input during long work, and show its progress; the window never freezes.

Boundary:
- Unsaved work is not the window's to throw away: closing a window with unsaved changes saves them or asks the user first, never discards them silently.
