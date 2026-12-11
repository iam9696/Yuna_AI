# Technology: Mollie

Constraints for code that charges customers with Mollie:
- Only the server holds the API keys, `live_` and `test_`; the profile ID is all that Mollie Components get in the browser.
- Every payment creation passes a `webhookUrl` and a `redirectUrl`.
- To pay, the customer goes to the `_links.checkout.href` the created payment returns.
- A webhook request brings nothing but the payment `id`; the handler retrieves the payment from the API and takes its status from there, not from the request.
- `amount.value` is a string carrying exactly the decimals of its currency, two for EUR, beside `amount.currency`, formatted from the stored amount at the moment the request is built.
- A fetched payment is confirmed by the status `paid` alone; `open`, `pending` and `authorized` confirm nothing, and `canceled`, `expired` and `failed` close it unpaid.
