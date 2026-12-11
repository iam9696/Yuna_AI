# Surface: Error Page

The page shown when the requested address does not exist or the service fails to serve it.

Responsibilities:
- The response carries the status of the failure: not found for an address that does not exist, server error for a failure to serve it, never a success status.
- The page tells a missing address apart from a failure of the service: the first says the address does not exist; the second says the service failed and the address is right.
- The page offers a way onward, at least a link to the home page.
- The document title names the failure.

Boundary:
- The error is shown at the requested address. The page never redirects to, or stands in for, the home page or another page.
