# Domain: Card Data Security

This artifact stores, processes or transmits payment card data, or includes a page on which a cardholder types it.

Vocabulary that applies:
- Card number: the primary account number on the card. Cardholder data: the card number together with the name, expiry date and service code.
- Sensitive authentication data: full track data, the card verification code and the PIN or PIN block.
- Authorisation: the issuer approving a payment.
- Unreadable: turned into a truncation, a one-way hash of the whole number, a token or strong cryptography.

What "correct" means here:
- Once a payment is authorised, no sensitive authentication data is retained, encrypted or not. The trap: keeping the card verification code on the argument that it is encrypted; nothing of it remains after authorisation.
- A displayed card number is always masked, leaving visible no more than the issuer identification number and the last four digits. Showing further digits needs a declared business need.
- Every stored card number, in logs and messages too, is made unreadable through truncation, a one-way hash of the whole number, tokens or strong cryptography.
- Strong cryptography protects the card number every time it crosses open, public networks.
- On a page that collects card data, each script running in the consumer's browser is authorised, inventoried with its justification and integrity-checked, and any unauthorised change to the page is detected.

The typical wrong assumption:
- That saved cards, card storage or the artifact's own card fields come with every payment flow. Card data is present only as far as the input declares the artifact handles it; nothing is added.
