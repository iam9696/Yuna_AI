# Technology: Redsys review

Code that takes payments through the Redsys virtual POS by redirection is defective when:
- the merchant's secret signing key, or the signature computation, reaches browser code;
- the request does not post `Ds_SignatureVersion`, `Ds_MerchantParameters` and `Ds_Signature`, or `Ds_MerchantParameters` is not the Base64 of a JSON object of `Ds_Merchant_` fields;
- `Ds_Signature` is not computed with the key diversified by 3DES over `Ds_Merchant_Order` and HMAC-SHA256 over `Ds_MerchantParameters`, or `Ds_SignatureVersion` is not `HMAC_SHA256_V1`;
- `Ds_Merchant_Order` falls outside 4 to 12 characters, its first 4 are not numeric, or an order number can repeat;
- a notification is acted on without recomputing its signature with its own `Ds_Order` and comparing it in the URL-safe Base64 alphabet with the received `Ds_Signature`;
- a `Ds_Response` outside `0000` to `0099` counts as authorised;
- the test and real endpoints share a key, or the endpoint is written into the code apart from the key's configuration.
