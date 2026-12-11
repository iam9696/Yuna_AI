# Surface: Notification Service

The service that delivers messages to people over channels outside the application, such as email, text messages or push.

Responsibilities:
- Once a recipient opts out of a kind of notification on a channel, no further notification of that kind reaches them on that channel.
- An event yields no more than one notification per recipient and channel, however many times its trigger arrives or is retried.
- Every send keeps a record of its result for each recipient and channel.
- No more sends go to an address after it has bounced permanently.

Boundary:
- Sending happens apart from the action that triggers it; when the delivery provider fails, that action neither fails nor is undone.
