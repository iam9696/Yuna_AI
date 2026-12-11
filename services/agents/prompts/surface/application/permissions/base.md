# Surface: Permissions

The region that decides who may read and do what, enforced where the data and the actions live.

Responsibilities:
- Access is denied unless a rule grants it, and a check that fails or lacks data denies.
- Each role holds only the permissions its tasks need.
- Access to a record is checked against that record's owner or scope, not only against the user's role.

Boundary:
- Every protected read and action is authorized on the server for each request; hiding a control in the interface is not authorization.
