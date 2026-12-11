# Surface: Permissions

The region that settles who may read and do what, enforced where the data and the actions are.

Responsibilities:
- Nothing is allowed until a rule allows it, and a check that errors or misses data refuses.
- A role carries no permission beyond what its tasks require.
- Reading or changing a record is checked against the owner or scope of that record, not just the role of the user.

Boundary:
- The server authorizes each protected read and action on every request; a control hidden in the interface authorizes nothing.
