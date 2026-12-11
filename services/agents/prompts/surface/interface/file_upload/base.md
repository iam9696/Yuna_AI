# Surface: File Upload

The control through which the user picks files from their device and sends them.

Responsibilities:
- Carry a visible label and state, before a file is picked, the limits on type, size and number of files that the control enforces.
- Pair any drop zone with an equivalent control that opens the file picker by pointer click and by keyboard.
- Name each file rejected for its type, size or count next to the control, with the reason and what would be accepted.
- Show the progress of each file while it uploads, and expose its completion or failure as a status message for that file.

Boundary:
- Storing, scanning and processing the files belong where they are received. The type and size checks the control makes do not replace the checks made there.
