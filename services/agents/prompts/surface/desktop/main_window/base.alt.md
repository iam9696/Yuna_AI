# Surface: Main Window

The principal window of a desktop application, the one where its main work gets done.

Responsibilities:
- The window title says which document is open or which view is showing.
- On reopening, the window takes back the size and position it closed with, brought inside the visible screen area if that area has changed.
- The window can be resized; at any size down to its minimum, each control is visible or can be scrolled to.
- While long work runs, the window still answers input and shows how the work progresses; it does not freeze.

Boundary:
- The window does not get to drop unsaved work: on closing with unsaved changes, it either saves them or asks the user before anything is lost, never discarding them in silence.
