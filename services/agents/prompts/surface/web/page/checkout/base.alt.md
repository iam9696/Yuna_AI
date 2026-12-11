# Surface: Checkout Page

The sequence of steps in which the user enters delivery and payment details and places the order.

Responsibilities:
- An account is never a condition for placing the order, unless the input makes it one.
- The fields for name, address, email, phone and card declare their input purpose.
- No value the user has already given is requested a second time: stepping back keeps it, and billing can take over the delivery address.
- Ahead of placing the order, present a review of the items, the delivery address and method, the payment method and the total, with each open to change.

Boundary:
- Checkout receives the cart unchanged and alters neither its items nor its prices. Coupons, gift options and payment methods are present only in the form the input declares.
