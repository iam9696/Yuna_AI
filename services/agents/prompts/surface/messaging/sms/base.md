# Surface: SMS

The short text message sent to a phone number.

Responsibilities:
- Every destination number is stored and sent in E.164 international format.
- The text fits one segment: at most 160 characters in the GSM 7-bit alphabet, or 70 when any character falls outside it.
- The text names the sender in its first words.
- A message of a recurring series says how to stop the series, and a stop request ends later messages of that series to that number.

Boundary:
- The only secret a text carries is a one-time code that expires and works once; no password, full card or account number or other credential goes in it.
