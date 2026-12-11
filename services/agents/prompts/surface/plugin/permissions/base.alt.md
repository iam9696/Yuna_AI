# Surface: Plugin Permissions

The capabilities of the host that the plugin declares and asks for: which data it can read, which actions it can perform and which sites or resources it can reach.

Responsibilities:
- Every permission the plugin declares is one its code uses, and no declared permission goes unused.
- Site and resource access covers only what the feature needs; no grant extends to every site or every resource.
- A permission that only an optional feature needs is asked for at the moment the user enables that feature, never at install.
- If an optional permission is refused or withdrawn, the feature depending on it is disabled and everything else in the plugin goes on working.

Boundary:
- The access a permission grants serves only the feature it was granted for, and nothing obtained through it goes to any other party.
