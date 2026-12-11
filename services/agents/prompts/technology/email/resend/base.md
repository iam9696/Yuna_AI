# Technology: Resend

Constraints for code that sends mail through Resend:
- Every SDK call reads the `{ data, error }` object it returns and handles `error`; an API failure arrives there, not as a thrown exception.
- The `from` address belongs to a domain verified in Resend; the `onboarding@resend.dev` testing address is not used to send to real recipients.
- Messages sent together go through `resend.batch.send`, with at most 100 messages per call.
- A webhook request is verified with the endpoint's signing secret over its raw body and its `svix-id`, `svix-timestamp` and `svix-signature` headers before its event is processed.
