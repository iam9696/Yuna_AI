# Surface: Notification Service

The service that sends messages to people through channels outside the application, such as email, text messages or push.

Responsibilities:
- A recipient who has opted out of a kind of notification on a channel receives no more of that kind on that channel.
- Each event produces at most one notification per recipient and channel, even when its trigger is delivered or retried more than once.
- Each send records its outcome per recipient and channel.
- An address that bounced permanently receives no further sends.

Boundary:
- Notifications are sent outside the action that triggers them; a failure of the delivery provider never fails or undoes that action.
