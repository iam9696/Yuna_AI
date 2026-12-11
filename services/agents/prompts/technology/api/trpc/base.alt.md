# Technology: tRPC

Constraints for tRPC routers, procedures and clients:
- The backend calls `initTRPC` a single time, and all routers, procedures and middleware are built from that instance.
- Input to a procedure is declared through `.input(validator)`, and the resolver takes it only from its `input` argument.
- Read-only procedures are `.query()`; procedures that change state are `.mutation()`.
- Expected failures are thrown as `TRPCError` carrying the code that matches the cause (`BAD_REQUEST`, `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`…), never as a plain `Error`.
- Client code brings in the router as a type only (`import type { AppRouter }`) and imports no module of the server.
