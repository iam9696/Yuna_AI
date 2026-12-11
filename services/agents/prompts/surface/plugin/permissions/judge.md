# Surface: Plugin Permissions review

The permissions of a plugin are defective when:
- the plugin declares a permission its code does not use, or its code uses a capability it does not declare;
- a grant covers all sites or all resources, or more of them than the feature needs;
- a permission needed only by an optional feature is requested at install instead of when the user turns the feature on;
- denying or removing an optional permission breaks features that do not need it;
- what a permission gives access to is used for another feature or sent to another party.
