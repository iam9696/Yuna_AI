# Domain: Commerce

This artifact serves an **online commerce** product: the transaction itself
happens in the artifact.

Vocabulary that applies:
- Cart, order, checkout, payment intent, fulfilment, return. Each names a
  distinct state, and conflating two of them produces defects that only surface
  at the money boundary.

What "correct" means here:
- Every state transition of an order is explicit and recoverable. A flow that
  works only when nothing fails is not a commerce flow.
- Prices, taxes and totals are computed in one place, never re-derived at the
  surface.
- Anything touching payment is a boundary with an external authority, never
  internal state you may assume.

The typical wrong assumption:
- That the happy path is the feature. In commerce the abandoned, failed and
  duplicated paths are the feature; the happy path is the easy part.
