# Surface: Audit Log review

An audit log is defective when:
- an entry lacks the actor, the action, the target, the time, the origin or the outcome;
- a denied or failed attempt leaves no entry;
- an entry holds a password, token, key or session identifier, or personal data beyond what identifies the actor and the target;
- a timestamp lacks its offset from UTC, or entries mix timestamp formats;
- a value from the user, written into an entry, forges a new entry or splits one;
- an operation of the application edits or deletes an entry.
