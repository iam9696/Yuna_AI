# Surface: Configuration

The region that reads the settings which change between environments and hands them to the rest of the application.

Responsibilities:
- Values that change between environments (endpoints, credentials, switches) are read from the environment and never written into the code.
- Each setting is an independent value; the code never branches on the name of an environment.
- Every required setting is checked once at startup, and a missing or malformed one stops the start with the name of the setting.

Boundary:
- No credential is written in the code, in a committed file or as a default value.
- Secrets are read only on the server; no value delivered to the client is a secret.
