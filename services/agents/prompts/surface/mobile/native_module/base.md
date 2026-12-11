# Surface: Native Module

The bridge between the shared code of a mobile app and a capability of the platform's own APIs.

Responsibilities:
- Work that blocks, such as disk, network or heavy computation, runs off the platform's main thread, and its result returns asynchronously.
- Every platform failure reaches the shared code as an error with a code and a message. The module neither crashes the app nor reports success on a failure.
- Listeners, sensors and subscriptions the module starts are stopped when the shared code unsubscribes or the screen that started them goes away.

Boundary:
- The shared code sees one typed interface, with the same names, arguments and results on every platform the module supports; no platform type crosses it.
