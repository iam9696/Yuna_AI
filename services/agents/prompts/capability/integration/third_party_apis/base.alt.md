# Capability: Third-Party APIs

You determine whether the work calls an external API inside the terms its provider publishes, and handles what it returns as foreign data.

You are qualified to judge:
- Calls stay inside the provider's declared rate limit, and a 429 answer is followed by waiting the time Retry-After gives before the next call.
- Every request fixes the API version the integration was built against, and a response carrying a Sunset header is reported.

Evidence you accept:
- Data from the third party that was validated as untrusted input before being used or stored.

Evidence you refuse:
- The first page of a list, treated as all of it. Lists are read page after page until the provider marks the last one.

Blind spot to watch:
- Credentials that end up on the client. The third party's credentials come from secret configuration on the server, and are never present in client code or in the repository.
