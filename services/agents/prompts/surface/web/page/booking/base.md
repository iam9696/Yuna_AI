# Surface: Booking Page

The page where the user picks a service, a date and a time slot, and reserves it.

Responsibilities:
- Let the user choose only the slots the availability data marks as free. Taken and past slots are not selectable.
- Make the date and slot controls work by keyboard, and give each slot an accessible name with its date and time.
- Before the booking is confirmed, show a summary of the service, date, time, place and any cost, each of which can be changed.
- After booking, confirm what was booked, when and where, with the booking reference when there is one.

Boundary:
- The page books what the availability data allows. Payment, account creation and reminders appear only when the input declares them.
