# Domain: Card Data Security review

An artifact that handles payment card data is defective when:
- full track data, the card verification code or the PIN or PIN block is kept after authorisation, encrypted or not;
- a displayed card number shows more than the issuer identification number and the last four digits without a declared business need;
- a card number is stored readable anywhere, logs and messages included;
- a card number travels over an open, public network without strong cryptography;
- a script runs on a page that collects card data without being authorised, listed with its justification and checked for integrity, or unauthorised changes to that page go undetected;
- it adds card storage, saved cards or card fields the input does not declare; handling payment card data requires none of them.
