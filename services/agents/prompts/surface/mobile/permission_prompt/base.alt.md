# Surface: Permission Prompt

The point at which a mobile app requests access to a protected capability, such as the camera, location, contacts or notifications.

Responsibilities:
- A permission is asked for at the moment the user begins the feature that requires it, one request at a time, and never in a group at launch.
- Each request comes with plain words that say what this app will do with the access.
- The app requests only the permissions its declared features use, and each at the smallest scope that works: approximate location instead of precise, while in use instead of always, a one-time picker instead of the whole library.
- Once a permission is denied, its feature says it is turned off and offers an alternative or a link to the system settings. Everything else keeps working, and the app does not ask again on its own.

Boundary:
- The user is never pushed or misled into granting: no screen shown before the system request copies its look, and no screen keeps coming back until the user accepts.
