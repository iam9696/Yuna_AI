# Domain: Payment Services

This artifact serves a payment service provider that carries out payments, issues payment instruments or keeps payment accounts for its users.

Vocabulary that applies:
- Payment service provider (proveedor de servicios de pago): payment institution (entidad de pago), electronic money institution (entidad de dinero electrónico).
- Payer (ordenante), payee (beneficiario), payment service user (usuario de servicios de pago), payment instrument (instrumento de pago).
- Framework contract (contrato marco), payment transaction (operación de pago), credit transfer (transferencia), unauthorised transaction (operación no autorizada).
- Safeguarding (salvaguarda), verification of payee (verificación del beneficiario).

What "correct" means here:
- Users' funds, whether received from them or through another provider to execute their payment transactions, stay apart from the provider's own funds and are safeguarded. The provider never puts them to its own business.
- Every change to the framework contract reaches the user, on paper or another durable medium, at least two months before it would apply, and until then the user may end the contract at no charge.
- An unauthorised payment transaction reported by the payer is refunded by the payer's provider at once, and no later than the end of the next business day, leaving the account as it would have been. Only reasonable grounds to suspect fraud, communicated to the competent authority, delay it.
- For unauthorised transactions with a lost, stolen or misappropriated payment instrument, the payer bears 50 euros of the losses at most, nothing after notifying the loss, and more only for fraud or gross negligence. The trap: terms that put on the payer every transaction made with the payer's credentials.
- No credit transfer in euros is authorised before the provider has checked the payee's name against the account identifier given and told the payer whether they match, nearly match, with the matching name, or do not match.

The typical wrong assumption:
- That a payment provider comes with wallets, cards, instant transfers, currency exchange, payment links, merchant dashboards or account aggregation. None of them exists unless the input declares it; nothing else is added.
