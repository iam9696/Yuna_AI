# Surface: Newsletter

The message sent in one send to every address subscribed to a list.

Responsibilities:
- Every send carries a visible unsubscribe link in the body and a list-unsubscribe header that unsubscribes in one click; neither asks the recipient to sign in.
- An address that unsubscribes is left out of every later send to that list.
- Every HTML message carries a plain-text alternative with the same content.
- Every image carries a text alternative, and no information or action exists only inside an image.

Boundary:
- A notice about one recipient's own action or account (receipt, reset, verification) is not sent through the list; it goes as a transactional message, outside the list's subscription.
