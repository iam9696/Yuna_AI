# Domain: Payment Services

This artifact serves a payment service provider that executes payments, issues payment instruments or holds payment accounts for its users.

Vocabulary that applies:
- Payment service provider (proveedor de servicios de pago): payment institution (entidad de pago), electronic money institution (entidad de dinero electrónico).
- Payer (ordenante), payee (beneficiario), payment service user (usuario de servicios de pago), payment instrument (instrumento de pago).
- Framework contract (contrato marco), payment transaction (operación de pago), credit transfer (transferencia), unauthorised transaction (operación no autorizada).
- Safeguarding (salvaguarda), verification of payee (verificación del beneficiario).

What "correct" means here:
- Funds received from users, or through another provider for executing their payment transactions, are kept separate from the provider's own funds and safeguarded. They are never used for the provider's own business.
- A change to the framework contract is proposed to the user on paper or another durable medium at least two months before the date it would apply, and the user can terminate the contract free of charge before that date.
- When the payer reports an unauthorised payment transaction, the payer's provider refunds it immediately, and at the latest by the end of the following business day, restoring the account to the state it would have had. The only exception is reasonable grounds to suspect fraud, communicated to the competent authority.
- The payer bears at most 50 euros of the losses from unauthorised transactions with a lost, stolen or misappropriated payment instrument, nothing for transactions after notifying the loss, and more only for fraud or gross negligence. The trap: terms that make the payer liable for every transaction made with the payer's credentials.
- Before the payer authorises a credit transfer in euros, the provider checks the payee's name against the account identifier given and tells the payer whether they match, nearly match, with the name that matches, or do not match.

The typical wrong assumption:
- That a payment provider needs wallets, cards, instant transfers, currency exchange, payment links, merchant dashboards or account aggregation. They exist only as the input declares them; nothing else is added.
