# Technology: Mailgun

Constraints for code that delivers mail with Mailgun:
- The client points at the API host of the domain's region: `https://api.eu.mailgun.net` when the domain is in the EU region, `https://api.mailgun.net` when it is in the US region.
- `messages.create(domain, data)` names the sending domain of each send, and the `from` address belongs to that domain.
- Only tests send through the sandbox domain; mail to real recipients leaves from a verified sending domain.
- One call to many independent recipients includes `recipient-variables`, which gives every recipient a separate copy addressed to it alone.
- An incoming webhook is trusted only if its `signature` equals the HMAC-SHA256, under the HTTP webhook signing key, of its `timestamp` followed by its `token`.
