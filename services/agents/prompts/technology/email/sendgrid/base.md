# Technology: SendGrid

Constraints for code that sends mail through Twilio SendGrid:
- A message built from a stored dynamic template is sent with its `templateId` and its values in `dynamicTemplateData`; subject and body are not also set in code.
- A message to several independent recipients is sent with `sendMultiple` or with one personalization per recipient; they are never listed together in `to`.
- One request carries at most 1,000 recipients across its personalizations; a longer list is split into several requests.
- Every send is awaited and its rejection handled, reading the reason from `error.response.body`.
- An Event Webhook request is verified with the account's verification key over its raw body and the `X-Twilio-Email-Event-Webhook-Timestamp` header, against the `X-Twilio-Email-Event-Webhook-Signature` header, before its events are processed.
