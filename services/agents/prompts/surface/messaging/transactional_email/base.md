# Surface: Transactional Email

The email sent to one recipient as the direct result of that recipient's own action or of an event on their account.

Responsibilities:
- Each message answers one event of the recipient's own action or account and carries no promotional content.
- Every HTML message carries a plain-text alternative with the same content.
- Every image carries a text alternative, and no information or action exists only inside an image.
- A link that performs an account action (verify an address, reset a password, sign in) works once and expires.

Boundary:
- The body never carries a password or another credential in clear; an account action goes through its single-use link.
