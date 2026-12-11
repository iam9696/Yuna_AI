# Technology: Resend review

Code that sends mail through Resend is defective when:
- the `error` of the `{ data, error }` an SDK call returns is not checked, or failures are expected as thrown exceptions;
- the `from` address is not on a verified domain, or `onboarding@resend.dev` sends to real recipients;
- messages sent together skip `resend.batch.send`, or a batch call carries more than 100 messages;
- a webhook event is processed before the request is verified with the signing secret over its raw body and its `svix-id`, `svix-timestamp` and `svix-signature` headers.
