# Technology: SendGrid

Constraints for code that delivers mail with Twilio SendGrid:
- Messages from a stored dynamic template carry its `templateId` and their values in `dynamicTemplateData`, with no subject or body set again in code.
- Independent recipients of the same message each get their own copy, through `sendMultiple` or a personalization apiece; no `to` lists them side by side.
- A single request never exceeds 1,000 recipients over all its personalizations; longer lists are spread over several requests.
- Each send is awaited, and its rejection is handled with the reason taken from `error.response.body`.
- Event Webhook requests are checked with the account's verification key against their raw body and `X-Twilio-Email-Event-Webhook-Timestamp`, compared with `X-Twilio-Email-Event-Webhook-Signature`, and only then are their events handled.
