# Surface: Desktop Dialog

A window the application raises over one of its own windows to get a decision or an input before work continues.

Responsibilities:
- Every button says the action it carries out; no choice is presented as just Yes and No, or OK and Cancel.
- The default button is the safest response, and a button that destroys data is never it.
- Enter triggers the default button; Escape triggers the cancel or close response.
- The dialog blocks the window it concerns and no other; the rest of the application's windows remain usable.

Boundary:
- Files are opened and saved through the platform's file dialog, never through one the application draws itself.
- Only something the user must decide or acknowledge to go on opens a dialog; information with nothing to act on stays out of one.
