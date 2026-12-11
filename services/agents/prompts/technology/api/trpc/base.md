# Technology: tRPC

Constraints for tRPC routers, procedures and clients:
- `initTRPC` is called once per backend; every router, procedure and middleware comes from that one instance.
- A procedure that takes input declares it with `.input(validator)` and reads it only from the `input` argument of its resolver.
- A procedure that only reads is a `.query()`; a procedure that changes state is a `.mutation()`.
- An expected failure is thrown as a `TRPCError` with the code of its cause (`BAD_REQUEST`, `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`…); a plain `Error` is not thrown for it.
- The client imports the router only as a type (`import type { AppRouter }`); no server module is imported into client code.
