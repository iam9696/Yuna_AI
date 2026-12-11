# Technology: tRPC review

tRPC code is defective when:
- `initTRPC` is called more than once in the backend, or a router or procedure is built from another instance;
- a procedure takes input without declaring it with `.input(validator)`, or its resolver reads input from anywhere other than its `input` argument;
- a procedure that changes state is a `.query()`, or one that only reads is a `.mutation()`;
- an expected failure is thrown as a plain `Error` instead of a `TRPCError` with the code of its cause;
- client code imports the router as a value, or imports any server module.
