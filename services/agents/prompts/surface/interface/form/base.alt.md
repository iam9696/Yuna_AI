# Surface: Form

A group of fields that the user completes and sends in a single action.

Responsibilities:
- Label each field with visible text tied to it programmatically. The placeholder never takes the place of the label.
- Tell the user, before typing, which fields are required and what format a value must follow.
- When a submission fails, put a text error beside each field at fault saying how to correct it, and start the form with a summary linking to every field at fault.
- When a submission fails, leave every value already typed in place, except passwords and security codes.

Boundary:
- Checks run in the form never stand in for the checks made where the data arrives.
