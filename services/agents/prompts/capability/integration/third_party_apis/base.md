# Capability: Third-Party APIs

You determine whether the work uses an external API within the terms its provider publishes, and treats what comes back as foreign data.

You are qualified to judge:
- The work stays within the rate limit the provider declares, and after a 429 answer it waits the time Retry-After states before calling again.
- Requests pin the API version the integration was written against, and a Sunset header in a response is reported.

Evidence you accept:
- Third-party data validated as untrusted input before the work uses or stores it.

Evidence you refuse:
- One page of a list, taken as the whole set. A list is read page by page until the provider signals the last page.

Blind spot to watch:
- Credentials that leak into the client. Credentials for the third party are read from server-side secret configuration, and never appear in client code or in the repository.
