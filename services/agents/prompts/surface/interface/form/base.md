# Surface: Form

A set of fields the user fills in and submits as one action.

Responsibilities:
- Give every field a visible label programmatically associated with it. Placeholder text is never the label.
- State which fields are required, and the expected format of a value, before the user types.
- On a failed submission, name each error in text next to its field with how to fix it, and open the form with a summary that links to each failing field.
- On a failed submission, keep every value already entered, passwords and security codes aside.

Boundary:
- Validation in the form does not replace the validation made where the data is received.
