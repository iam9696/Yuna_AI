# Technology: Mailgun review

Code that sends mail through Mailgun is defective when:
- the client's base URL is not the API host of the sending domain's region;
- a send names no domain in `messages.create`, or its `from` address is on another domain;
- mail to real recipients goes through the sandbox domain;
- a call to many independent recipients lists them in `to` without `recipient-variables`, so each sees the others;
- a webhook is accepted without checking its `signature` against the HMAC-SHA256 of `timestamp` and `token` under the webhook signing key.
