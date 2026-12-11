# Surface: Cart Page

The page that gathers the items the user means to buy, ahead of checkout.

Responsibilities:
- Give every line the item's name, its chosen options, its unit price, its quantity and its line total.
- Allow each line's quantity to be changed, and the line to be taken out, without leaving the cart.
- Recalculate the totals as soon as a line changes, and announce the new figures as a status message.
- Display the subtotal and name the costs still to come, such as delivery or taxes, with their amount whenever it is known.

Boundary:
- The cart only gathers. Addresses and payment are the business of checkout, and discount codes, saved items or recommendations are present only when the input declares them.
