# Surface: Checkout Page

The steps where the user gives delivery and payment details and places the order.

Responsibilities:
- Placing the order does not require creating an account, unless the input requires one.
- The name, address, email, phone and card fields expose their input purpose.
- Nothing already entered in the order is asked for again: going back between steps keeps it, and the delivery address can be reused for billing.
- Before the order is placed, show a review of the items, the delivery address and method, the payment method and the total, each of which can be changed.

Boundary:
- Checkout takes the cart as it is and does not change its items or prices. Coupons, gift options and payment methods appear only as the input declares them.
