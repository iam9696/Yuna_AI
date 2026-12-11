# Surface: In-App Purchase

The part of a mobile app where digital content or a subscription is bought through the app store, screens and flow alike.

Responsibilities:
- Every price on screen is the localized one the store returns for that product; the app never carries a price of its own.
- A subscription is bought only after the screen has stated what it includes, its price, how often it bills and that it renews until cancelled.
- A new install or a new device gets back every non-consumable purchase and subscription, and a visible control restores them when the user asks.
- From app start, the app processes the transactions the store sends outside the purchase flow: pending, interrupted, approved later or renewed.

Boundary:
- Access comes from the purchase record the store issues, once verified, and never from what the app claims by itself; the app completes the transaction with the store only once the content is delivered.
