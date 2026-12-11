# Surface: Loading State

What a region shows while the data or result it waits for has not arrived.

Responsibilities:
- Show an indicator in the waiting region for any wait longer than about one second, and how much is done for any wait longer than about ten seconds, when that amount is known.
- Expose the start and the end of loading to assistive technology as a busy state or a status message, without moving focus.
- Make the placeholder take the space of the content it awaits, and let the content arrive without moving what surrounds it.
- End every load in content, an empty state or an error state. A request that fails or times out never leaves the indicator running.

Boundary:
- The loading state shows that something is pending. Fetching, retrying and deciding what comes next belong to whoever owns the request.
