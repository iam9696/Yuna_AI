# Surface: Notification Service review

A notification service is defective when:
- a recipient who opted out of a kind of notification on a channel still receives that kind on that channel;
- one event, delivered or retried more than once, produces more than one notification for the same recipient and channel;
- a send leaves no record of its outcome for its recipient and channel;
- an address that bounced permanently is sent to again;
- a failure of the delivery provider fails or undoes the action that triggered the notification.
