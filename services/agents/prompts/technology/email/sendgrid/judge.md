# Technology: SendGrid review

Code that sends mail through Twilio SendGrid is defective when:
- a send that uses a stored dynamic template lacks `templateId` or `dynamicTemplateData`, or sets subject and body again in code;
- several independent recipients are listed together in `to`, so each sees the others;
- a request carries more than 1,000 recipients;
- a send is not awaited or its rejection is not handled;
- Event Webhook events are processed before the request is verified against its signature and timestamp headers with the verification key.
