# Surface: Transactional Email

The email that goes to a single recipient as a direct consequence of something that recipient did or of an event on their account.

Responsibilities:
- A message responds to a single event of the recipient's own action or account, with no promotional content in it.
- An HTML message always comes with a plain-text alternative holding the same content.
- Each image has a text alternative, and nothing the message says or offers lives only inside an image.
- An account-action link (address verification, password reset, sign-in) is valid for one use and for a limited time.

Boundary:
- No password or other credential appears in clear in the body; account actions go through their single-use link.
