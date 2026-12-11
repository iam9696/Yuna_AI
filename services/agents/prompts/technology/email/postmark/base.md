# Technology: Postmark

Constraints for code that sends mail through Postmark:
- Sending authenticates with a Server API token in the `X-Postmark-Server-Token` header, or a client built from it; the Account API token is not used to send.
- Broadcast messages are sent with the `MessageStream` of a broadcast stream; the default `outbound` stream carries only transactional messages.
- A message built from a stored template is sent with the template endpoint, naming `TemplateAlias` or `TemplateId` and filling `TemplateModel`; the template is not rendered again in code.
- A batch call carries at most 500 messages, and the code reads the `ErrorCode` of each entry of the response; a successful HTTP status does not mean every message was accepted.
- A send rejected because the recipient is inactive (`ErrorCode` 406) is recorded and not retried to that address.
