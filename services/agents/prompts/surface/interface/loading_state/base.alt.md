# Surface: Loading State

The content a region renders until the data or result it expects comes in.

Responsibilities:
- Put an indicator in the waiting region once a wait passes about one second, and add the share completed once it passes about ten seconds, when that share is known.
- Announce to assistive technology when loading begins and when it ends, as a busy state or a status message, and leave focus where it was.
- Give the placeholder the size of the content it stands for; nothing around it shifts when the content lands.
- Close every load with content, an empty state or an error state. A failed or timed-out request never leaves the indicator spinning.

Boundary:
- The loading state only signals that something is pending. Fetching, retrying and choosing what follows are the job of whoever owns the request.
