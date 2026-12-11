# Technology: Resend

Constraints for code that delivers mail with Resend:
- The `{ data, error }` an SDK call returns is always read and its `error` handled; API failures land in that object instead of being thrown.
- `from` is an address on a domain verified in Resend; `onboarding@resend.dev`, the testing address, never sends to real recipients.
- Several messages at once are sent with `resend.batch.send`, never more than 100 in a single call.
- Before an incoming webhook event is handled, the request is checked with the endpoint's signing secret against its raw body and its `svix-id`, `svix-timestamp` and `svix-signature` headers.
