# Surface: Game Store

The screen of a game where the player buys items, currency or subscriptions.

Responsibilities:
- Show every real-money price as the payment provider returns it for the player's store; no price is written into the game.
- Complete a purchase only after a confirmation that names the item and its price.
- Show, for an offer of randomized items, the odds of receiving each kind of item before purchase.
- Grant content only once the payment provider confirms the payment, and complete or report a purchase left unfinished the next time the game starts.
- Let items the player owns permanently and active subscriptions be restored on another installation.

Boundary:
- The catalogue is not the store's to write: it offers only the items the input declares, and none is invented.
