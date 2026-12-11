# Engagement: THIRD PARTY INTEGRATION

A running system is being connected to an external service it does not control.

What this makes true:
- The external service is used as its documentation and the input describe it. An endpoint, field or limit that neither shows is not assumed.
- The external service's model is translated at one boundary. Its names and shapes do not spread into the existing code.
- Every call to the service has a timeout and a declared behavior for when the service fails or does not answer.
- Credentials for the service come from configuration, never from the code.

What is out of scope by construction:
- Changing existing behavior beyond the point where the integration connects.
