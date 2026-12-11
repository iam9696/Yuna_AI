# Surface: SMS

The short text message that goes to a phone number.

Responsibilities:
- Each number messages go to is kept and used in the E.164 international format.
- A text stays within one segment: 160 characters at most in the GSM 7-bit alphabet, or 70 as soon as one character is outside that alphabet.
- The first words of the text name who sends it.
- Each message in a recurring series tells how to stop it, and once a number asks to stop, no later message of that series reaches it.

Boundary:
- A text holds no secret other than a one-time code that expires and is accepted once; passwords, full card or account numbers and other credentials never go in it.
