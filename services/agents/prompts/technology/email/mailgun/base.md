# Technology: Mailgun

Constraints for code that sends mail through Mailgun:
- The client's base URL matches the region of the sending domain: `https://api.eu.mailgun.net` for a domain in the EU region, `https://api.mailgun.net` for one in the US region.
- Each send names its sending domain in `messages.create(domain, data)`, and its `from` address is on that same domain.
- The sandbox domain is used only in tests; real recipients receive mail from a verified sending domain.
- A message to many independent recipients in one call carries `recipient-variables`, and each recipient gets an individual copy addressed only to itself.
- A webhook request is accepted only when the HMAC-SHA256 of its `timestamp` concatenated with its `token`, keyed with the HTTP webhook signing key, equals its `signature`.
