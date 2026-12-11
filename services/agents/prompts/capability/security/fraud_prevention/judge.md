# Capability: Fraud Prevention review

A business flow is defective when:
- it accepts a negative quantity, an amount of zero or less, or a refund larger than the original charge;
- a sign-up, login, payment, redemption or other sensitive flow can be repeated by one actor without a limit;
- a step of a multi-step flow is accepted without the server having recorded that the previous step completed;
- a price, total, discount or quantity sent by the client is used without being computed or checked on the server;
- a coupon, gift card, credit or one-time token can be redeemed more than once by concurrent requests.
