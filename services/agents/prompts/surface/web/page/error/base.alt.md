# Surface: Error Page

The page served when the requested address does not exist or the service cannot serve it.

Responsibilities:
- The response status names the failure: not found for a missing address, server error for a failure to serve, and never a success.
- A missing address and a failed service get different messages: one says the address does not exist; the other says the service failed and the address is correct.
- A way onward is always offered, at minimum a link to the home page.
- The document title states which failure this is.

Boundary:
- The error appears at the address that was requested. No redirect sends the visitor to the home page or anywhere else, and no other page is served in its place.
