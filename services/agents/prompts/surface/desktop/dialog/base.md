# Surface: Desktop Dialog

A window the application opens over one of its windows to ask for a decision or for input before the work goes on.

Responsibilities:
- Label each button with the action it performs; a choice is never offered as Yes and No, or OK and Cancel, alone.
- Make the safest response the default button; a button that destroys data is never the default.
- Activate the default button with Enter and the cancel or close response with Escape.
- Block only the window the dialog is about; the application's other windows stay usable.

Boundary:
- Opening and saving files go through the platform's file dialog, not one the application draws.
- A dialog appears only for something the user has to decide or acknowledge to continue; information the user cannot act on does not open one.
