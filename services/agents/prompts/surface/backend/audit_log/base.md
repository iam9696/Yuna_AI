# Surface: Audit Log

The record of who did what to which data, kept for later review.

Responsibilities:
- Each entry records who acted, the action, its target, when, from where and the outcome.
- Denied and failed attempts are recorded as well as successful ones.
- Entries carry no passwords, tokens, keys or session identifiers, and personal data only as far as it identifies the actor and the target.
- Each timestamp carries the date, the time and the offset from UTC, in one format across all entries.
- Values that come from the user are encoded before they enter an entry, and cannot forge an entry or split one in two.

Boundary:
- Entries are only appended: no operation of the application edits or deletes one.
