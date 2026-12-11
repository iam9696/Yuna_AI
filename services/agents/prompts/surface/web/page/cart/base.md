# Surface: Cart Page

The page that lists what the user has chosen to buy, before checkout.

Responsibilities:
- Show on each line the item's name, the options chosen for it, the unit price, the quantity and the line total.
- Let the user change the quantity of each line, and remove the line, from the cart itself.
- Update the totals at once when a line changes, and expose the update as a status message.
- Show the subtotal and say which costs, such as delivery or taxes, are still to be added, with their amount when it is known.

Boundary:
- The cart collects. Addresses and payment belong to checkout, and discount codes, saved items or recommendations appear only when the input declares them.
