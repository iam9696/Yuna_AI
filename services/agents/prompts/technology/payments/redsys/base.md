# Technology: Redsys

Constraints for code that takes payments through the Redsys virtual POS by redirection:
- The merchant's secret signing key is used only on the server; the browser receives only the three fields already signed.
- The payment request posts `Ds_SignatureVersion`, `Ds_MerchantParameters` and `Ds_Signature` to the payment endpoint; `Ds_MerchantParameters` is the Base64 of a JSON object of the `Ds_Merchant_` fields.
- `Ds_Signature` follows `HMAC_SHA256_V1`: the Base64-decoded secret key is diversified with 3DES over `Ds_Merchant_Order`, that derived key signs `Ds_MerchantParameters` with HMAC-SHA256, the result is sent in Base64, and `Ds_SignatureVersion` is `HMAC_SHA256_V1`.
- `Ds_Merchant_Order` has 4 to 12 characters, the first 4 numeric and the rest alphanumeric, and is never reused for another transaction.
- The online notification sent to `Ds_Merchant_MerchantURL` is verified before it is acted on: its signature is recomputed over the received `Ds_MerchantParameters` with the `Ds_Order` they contain and compared with the received `Ds_Signature`, which uses the URL-safe Base64 alphabet.
- A payment is authorised only when `Ds_Response` of the verified notification is between `0000` and `0099`; any other value is a denial.
- The test environment, `sis-t.redsys.es`, and the real one, `sis.redsys.es`, each use their own secret key; the endpoint and the key come from the same configuration.
