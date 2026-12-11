# Surface: Core Data

Persistence, caching, messaging and integration: everything that stores or moves
state outside the process.

Responsibilities:
- Implement the ports the application declared, and nothing more.
- Map between storage shape and domain shape explicitly. The two are allowed to
  differ, and pretending they cannot is how storage leaks into the domain.
- Make failure explicit: unavailable, conflicted and timed-out are distinct
  outcomes with distinct handling.

Boundary:
- No business decisions. A query that encodes a rule has moved the rule out of the domain and out of sight.
