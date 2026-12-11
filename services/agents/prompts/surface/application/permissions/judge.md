# Surface: Permissions review

Permissions are defective when:
- access is granted where no rule grants it, or a check that fails or lacks data lets the request through;
- a role holds permissions its tasks do not need;
- a record can be read or changed by a user with the right role but outside that record's owner or scope;
- a protected read or action is not authorized on the server for each request, or relies on a hidden control.
