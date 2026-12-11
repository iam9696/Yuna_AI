# Technology: Mollie

Constraints for code that takes payments through Mollie:
- API keys, `live_` and `test_`, are used only on the server; Mollie Components in the browser receive only the profile ID.
- Each payment is created with its `webhookUrl` and its `redirectUrl`.
- The customer is sent to the `_links.checkout.href` of the created payment to pay.
- The webhook request carries only the `id` of the payment; the handler fetches that payment from the API and reads its status there, never from the request.
- `amount.value` is a string with exactly the decimals of its currency, two for EUR, next to `amount.currency`, and is formatted from the stored amount when the request is built.
- Only the status `paid` of the fetched payment confirms it; `open`, `pending` and `authorized` do not, and `canceled`, `expired` and `failed` end it without payment.
