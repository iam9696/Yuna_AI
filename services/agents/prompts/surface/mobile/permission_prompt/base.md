# Surface: Permission Prompt

The moment a mobile app asks the user for access to a protected capability, such as the camera, location, contacts or notifications.

Responsibilities:
- Each permission is requested when the user starts the feature that needs it, one at a time, never as a batch at launch.
- The text shown with each request states in plain words what this app does with the access.
- Only permissions a declared feature uses are requested, each at the narrowest scope that serves it: approximate rather than precise location, while in use rather than always, a one-time picker rather than access to the whole library.
- After a denial, the feature that needs the permission says it is off and offers another way or a link to the system settings. The rest of the app keeps working, and the request is not repeated unprompted.

Boundary:
- Nothing pressures or misleads the user into granting: no screen before the system request imitates it, and no screen insists until the user agrees.
