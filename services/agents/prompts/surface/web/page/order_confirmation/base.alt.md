# Surface: Order Confirmation Page

The page shown to the customer right after an order is placed.

Responsibilities:
- The moment the order is placed, the page states that it was received and gives the order reference.
- The summary on the page (items, quantities, total charged, delivery or collection details) matches the recorded order.
- The confirmation can be kept: when the customer prints or saves it, all of its content survives as text.
- Neither the full card number nor the card security code is ever shown.

Boundary:
- The page shows an order already placed. A reload, or a return through the history, never places or charges it a second time.
