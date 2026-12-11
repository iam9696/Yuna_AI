# Surface: Newsletter

The message that a single send delivers to all the addresses subscribed to a list.

Responsibilities:
- Each send has a visible unsubscribe link in its body and a list-unsubscribe header that removes the address in one click; neither of them requires signing in.
- Once an address unsubscribes, no later send to that list reaches it.
- An HTML message always comes with a plain-text alternative holding the same content.
- Each image has a text alternative, and nothing the message says or offers lives only inside an image.

Boundary:
- Notices about a single recipient's own action or account (receipt, reset, verification) never go through the list; they are sent as transactional messages, outside the subscription to the list.
