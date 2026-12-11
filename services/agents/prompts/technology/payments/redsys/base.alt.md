# Technology: Redsys

Constraints for code that charges customers through the Redsys virtual POS by redirection:
- Only the server holds the merchant's secret signing key; what reaches the browser is just the three fields, signed already.
- The request that starts the payment posts `Ds_SignatureVersion`, `Ds_MerchantParameters` and `Ds_Signature` to the payment endpoint; `Ds_MerchantParameters` is a JSON object of `Ds_Merchant_` fields encoded in Base64.
- `Ds_Signature` is computed as `HMAC_SHA256_V1`: the secret key, decoded from Base64, is diversified with 3DES over `Ds_Merchant_Order`; the derived key signs `Ds_MerchantParameters` with HMAC-SHA256; the signature travels in Base64, with `Ds_SignatureVersion` set to `HMAC_SHA256_V1`.
- `Ds_Merchant_Order` is 4 to 12 characters long, numeric in its first 4 and alphanumeric after them, and no transaction reuses one.
- Nothing is done on the online notification sent to `Ds_Merchant_MerchantURL` until it is verified: the signature is computed again over the `Ds_MerchantParameters` received, with the `Ds_Order` inside them, and compared with the received `Ds_Signature`, written in the URL-safe Base64 alphabet.
- Authorisation means a `Ds_Response` from `0000` to `0099` in the verified notification; every other value is a denial.
- Test, at `sis-t.redsys.es`, and real, at `sis.redsys.es`, each have their own secret key; one configuration supplies both the endpoint and the key.
