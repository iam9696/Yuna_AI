# Engagement: THIRD PARTY INTEGRATION

A system that already runs is being joined to an external service outside its control.

What this makes true:
- The external service is used the way its documentation and the input describe it. No endpoint, field or limit is assumed that neither of them shows.
- The external service's model is translated at a single boundary. Its names and shapes stay out of the existing code.
- Each call to the service carries a timeout and a declared behavior for when the service fails or stays silent.
- The service's credentials are read from configuration, never written in the code.

What is out of scope by construction:
- Altering existing behavior past the point where the integration plugs in.
