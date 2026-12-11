# Surface: Native Module

The connection that lets the shared code of a mobile app reach a capability offered by the platform's own APIs.

Responsibilities:
- Blocking work, whether disk, network or heavy computation, never runs on the platform's main thread; its result comes back asynchronously.
- A failure on the platform side arrives in the shared code as an error carrying a code and a message. The module does not crash the app and does not answer success when the call failed.
- Each listener, sensor or subscription the module starts is stopped once the shared code unsubscribes or the screen that started it is gone.

Boundary:
- One typed interface faces the shared code, identical in names, arguments and results on each supported platform; platform types stay behind it.
