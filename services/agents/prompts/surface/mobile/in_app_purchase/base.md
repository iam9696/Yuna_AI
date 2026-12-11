# Surface: In-App Purchase

The screens and the flow where the user of a mobile app buys digital content or a subscription through the app store.

Responsibilities:
- The price shown is the localized price the store returns for the product, never a price written into the app.
- Before a subscription is bought, the screen states what it gives, its price, its billing period and that it renews until cancelled.
- Non-consumable purchases and subscriptions come back on a new install or a new device, and a visible control restores them on demand.
- Transactions the store delivers outside the purchase flow, whether pending, interrupted, approved later or renewed, are processed from the moment the app starts.

Boundary:
- Access is granted from the store's verified purchase record, never from the app's own claim; the transaction is completed with the store only after the content is delivered.
