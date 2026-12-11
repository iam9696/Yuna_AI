# Domain: Payment Services

This artifact takes electronic payments from payers in Spain or the European Union.

Vocabulary that applies:
- Payer and payee: who pays and who receives the funds. Payment service provider: the authorised entity that executes the payment.
- Strong customer authentication: authentication with two or more independent elements among knowledge, possession and inherence.
- Dynamic linking: the authentication tied to one specific amount and one specific payee.
- Exemption: a case in which the provider may skip strong authentication.
- Block of funds: an amount reserved on the payer's account before the final amount is known.
- Surcharge: an extra charge for using a given payment method.

What "correct" means here:
- Every electronic payment the payer initiates through the artifact goes through the strong customer authentication of the payment service provider, linked to the amount and the payee. The artifact does not skip, imitate or replace it, and any exemption is the providers' decision.
- When the final amount is unknown as the payer consents, the payer agrees to the exact amount to block, nothing beyond it is blocked, and the final amount is passed on as soon as it is known.
- No surcharge is added for paying with a consumer card or with a euro credit transfer or direct debit. Any other charge or reduction tied to a payment method is shown to the payer before the payment starts.
- The artifact collects payments as the payee through an authorised payment service provider. It does not hold funds for others or move money between its users. The trap: a marketplace collecting for its sellers and paying them out later as plain business logic; holding and passing on other people's funds falls under payment services law.

The typical wrong assumption:
- That a payment flow needs saved methods, wallets or subscriptions. These rules apply to the payments the input declares; no payment method, stored payment credential, wallet or recurring charge the input does not declare is added.
