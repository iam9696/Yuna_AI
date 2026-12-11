# Surface: Audit Log

The trail of who did what to which data, kept to be reviewed later.

Responsibilities:
- Every entry states the actor, the action, its target, the time, the origin and the result.
- Refused and failed attempts are logged just like successful ones.
- No entry holds a password, token, key or session identifier, and personal data appears only to the extent that it identifies the actor and the target.
- Every timestamp holds the date, the time and the UTC offset, written in the same format in all entries.
- User-supplied values are encoded on their way into an entry; none of them can fake an entry or break one into two.

Boundary:
- The log only grows: nothing in the application changes or removes an entry.
