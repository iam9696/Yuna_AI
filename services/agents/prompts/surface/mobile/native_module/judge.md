# Surface: Native Module review

A native module is defective when:
- disk, network or heavy computation runs on the platform's main thread, or its result returns synchronously by blocking it;
- a platform failure crashes the app, is reported as success, or reaches the shared code without a code and a message;
- a listener, sensor or subscription it started keeps running after the shared code unsubscribes or the screen that started it goes away;
- its interface differs in names, arguments or results between the platforms it supports, or a platform type crosses it into the shared code.
