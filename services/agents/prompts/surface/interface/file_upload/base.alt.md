# Surface: File Upload

The control that lets the user choose files on their device and send them.

Responsibilities:
- Have a visible label, and tell the user before any file is chosen which types, sizes and number of files the control accepts.
- Give every drop zone an equivalent control that opens the file picker with a pointer click or from the keyboard.
- When a file is refused for its type, size or count, name it beside the control with the reason and what is accepted instead.
- Display each file's progress during the upload, and announce its success or failure as a status message tied to that file.

Boundary:
- Keeping, scanning and processing the files happen where they arrive. The control's own type and size checks never stand in for the checks made there.
