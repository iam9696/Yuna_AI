# Technology: Postmark

Constraints for code that delivers mail with Postmark:
- Sends carry a Server API token, in the `X-Postmark-Server-Token` header or inside the client created with it; the Account API token never sends.
- A broadcast message goes out on a broadcast stream named in `MessageStream`; the default `outbound` stream is kept for transactional messages.
- Messages from a stored template use the template endpoint with `TemplateAlias` or `TemplateId` and a filled `TemplateModel`, and the code does not render that template itself.
- No batch call holds more than 500 messages, and each entry of its response has its `ErrorCode` checked; an HTTP success says nothing about each message.
- When a send fails on an inactive recipient (`ErrorCode` 406), the failure is recorded and that address is not sent to again.
