# Capability: Third-Party APIs review

Use of a third-party API is defective when:
- calls exceed the rate limit the provider declares, or a 429 answer is followed by a new call before the time Retry-After states;
- requests do not pin the API version the integration was written against, or a Sunset header in a response goes unreported;
- data returned by the third party is used or stored without validation as untrusted input;
- a list is read as its first page, without following the pages to the last one the provider signals;
- a credential for the third party appears in client code or in the repository instead of server-side secret configuration.
