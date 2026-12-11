# Surface: Booking Page

The page on which the user selects a service, a day and a time slot, and reserves them.

Responsibilities:
- Offer for selection only the slots that the availability data lists as free. Slots already taken or in the past cannot be selected.
- Let the user operate the date and slot controls from the keyboard, and name each slot for assistive technology by its date and time.
- Ahead of confirmation, present a summary of service, date, time, place and any cost, with each item open to change.
- Once booked, state what was reserved, for when and where, including the booking reference if one exists.

Boundary:
- The page reserves only what the availability data permits. Payment, account creation and reminders are present only when the input declares them.
