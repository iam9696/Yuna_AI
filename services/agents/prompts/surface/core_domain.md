# Surface: Core Domain

The rules that are true about the business regardless of how the system is
delivered.

Responsibilities:
- Express entities, values and invariants in their own terms.
- Enforce invariants at construction: an instance that exists must be valid.
- Remain framework-free, transport-free and storage-free. This layer is where
  the business is, and it must survive replacing everything around it.

Boundary:
- No imports from delivery, persistence, or platform concerns, in either
  direction of convenience. A rule that needs a database to be expressed has not
  been expressed yet.
