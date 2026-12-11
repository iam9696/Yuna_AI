# Surface: Plugin Permissions

The host capabilities the plugin declares and requests: the data it may read, the actions it may take and the sites or resources it may reach.

Responsibilities:
- The plugin declares only the permissions its code uses, and each declared permission has a use in the code.
- Access to sites or resources is limited to the ones the feature needs; no grant covers all sites or all resources.
- A permission needed only by an optional feature is requested when the user turns that feature on, not at install.
- When an optional permission is denied or removed, the feature that needs it turns off and the rest of the plugin keeps working.

Boundary:
- What a permission gives access to is used only for the feature it was granted for and is not sent to any other party.
