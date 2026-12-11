# Domain: Payment Services

This artifact accepts electronic payments from payers in Spain or the European Union.

Vocabulary that applies:
- Payer and payee: the one who pays and the one who receives the funds. Payment service provider: the authorised entity that carries out the payment.
- Strong customer authentication: authentication with at least two independent elements among knowledge, possession and inherence.
- Dynamic linking: authentication bound to one specific amount and one specific payee.
- Exemption: a case where the provider may leave out strong authentication.
- Block of funds: an amount held on the payer's account until the final amount is known.
- Surcharge: an extra fee for paying with a particular method.

What "correct" means here:
- Each electronic payment the payer starts through the artifact passes through the payment service provider's strong customer authentication, bound to the amount and the payee. The artifact never bypasses, mimics or substitutes it, and exemptions are for the providers to decide.
- If the final amount is not known when the payer consents, the payer accepts an exact amount to block, no more than that is blocked, and the final amount is sent on as soon as it is known.
- Paying with a consumer card or with a euro credit transfer or direct debit carries no surcharge. Any other charge or reduction linked to a payment method is shown to the payer before the payment begins.
- The artifact receives payments as the payee through an authorised payment service provider. It keeps no funds on behalf of others and transfers no money between its users. The trap: a marketplace collecting for its sellers and paying them later treated as ordinary business logic; holding and handing on other people's funds is governed by payment services law.

The typical wrong assumption:
- That saved methods, wallets or subscriptions come with every payment flow. The rules apply to the payments the input declares, and no payment method, stored payment credential, wallet or recurring charge it does not declare is added.
