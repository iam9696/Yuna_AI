# Surface: Loading State review

A loading state is defective when:
- a wait longer than about one second shows no indicator in the waiting region, or a wait longer than about ten seconds hides how much is done when that amount is known;
- the start or the end of loading is not exposed to assistive technology as a busy state or a status message, or it moves focus;
- the arriving content moves what surrounds it, with no placeholder holding its space;
- a failed or timed-out request leaves the indicator running instead of an error state;
- the loading state itself fetches, retries or decides what comes next.
