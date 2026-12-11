# Domain: Card Data Security

This artifact stores, processes or transmits payment card data, or contains a page where a cardholder enters it.

Vocabulary that applies:
- Card number: the primary account number printed on the card. Cardholder data: the card number with the name, expiry date and service code.
- Sensitive authentication data: full track data, the card verification code and the PIN or PIN block.
- Authorisation: the issuer's approval of a payment.
- Unreadable: replaced by truncation, a one-way hash of the whole number, a token or strong cryptography.

What "correct" means here:
- Sensitive authentication data is never kept after authorisation, not even encrypted. The trap: encrypting the card verification code and keeping it; after authorisation it is not kept at all.
- Whenever the card number is displayed, it is masked: at most the issuer identification number and the last four digits are visible. Showing more requires a declared business need.
- Wherever the card number is stored, logs and messages included, it is rendered unreadable by truncation, one-way hashing of the whole number, tokens or strong cryptography.
- The card number is protected with strong cryptography whenever it travels over open, public networks.
- Every script that runs in the consumer's browser on a page that collects card data is authorised, listed with its justification and checked for integrity, and unauthorised changes to that page are detected.

The typical wrong assumption:
- That a payment flow needs saved cards, card storage or its own card fields. Card data appears only as far as the input declares the artifact handles it; nothing else is added.
