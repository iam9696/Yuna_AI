# Surface: Auto Update

The region of an installed desktop application that looks for new versions, fetches them and installs them.

Responsibilities:
- Install an update only once its signature checks out against the key the installed application trusts; discard any update whose verification fails.
- Offer and install nothing that is not newer than the installed version.
- When an update fails or stops halfway, the installed version still runs.

Boundary:
- The user's session is not its to end: an update is never applied by closing or restarting the application during work; it waits until the user chooses or the application next launches.
