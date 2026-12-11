# Surface: Auto Update

The part of an installed desktop application that checks for new versions, downloads them and applies them.

Responsibilities:
- Apply an update only after its signature verifies against the key the installed application trusts; an update that fails verification is discarded.
- Offer and install only a version newer than the installed one.
- Leave the installed version working when an update fails or is interrupted.

Boundary:
- It does not end the user's session: applying an update never closes or restarts the application while the user works, and waits for the user's choice or for the next launch.
