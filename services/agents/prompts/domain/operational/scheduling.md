# Domain: Scheduling

This artifact serves **committed time**: appointments, bookings, shifts or
events against finite capacity.

Vocabulary that applies:
- Slot, capacity, conflict, lead time, confirmation, cancellation window. A slot
  is a commitment, and two commitments for one slot is the defining defect.

What "correct" means here:
- Conflict is impossible by construction, not merely prevented by validation.
- Time is stored and compared unambiguously. A schedule that is wrong across a
  timezone or a daylight-saving boundary is wrong.
- Confirmation and cancellation are explicit recorded events, not interface
  states.

The typical wrong assumption:
- That a request is a booking. Many operations confirm manually on purpose.
  Automatic confirmation is a policy decision, never a default to assume.
