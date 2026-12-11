# Surface: Game Store

The screen in a game where the player purchases items, currency or subscriptions.

Responsibilities:
- A real-money price appears exactly as the payment provider returns it for the player's store; the game holds no price of its own.
- No purchase goes through before a confirmation naming the item and what it costs.
- Before an offer of randomized items is bought, the odds of getting each kind of item are on display.
- Content is handed over only after the payment provider confirms payment, and a purchase that was left unfinished is completed or reported at the game's next start.
- Items owned permanently and subscriptions still active can be brought back on another installation.

Boundary:
- The store does not make up its catalogue: the items on offer are those the input declares, and no other.
