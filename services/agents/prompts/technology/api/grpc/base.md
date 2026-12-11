# Technology: gRPC and Protocol Buffers

Constraints for `.proto` definitions and the gRPC code built on them:
- Each `.proto` file declares its syntax (`syntax = "proto3";`) or its edition as its first statement.
- A field number is never changed or reused; the number and the name of a removed field go into `reserved`.
- The first value of every enum is zero and is named after the enum in UPPER_SNAKE_CASE with `_UNSPECIFIED` (`JOB_STATUS_UNSPECIFIED = 0` in `enum JobStatus`); every value of the enum carries that prefix.
- Each RPC takes its own `<Method>Request` message and returns its own `<Method>Response` message; no message serves two RPCs, and no scalar wrapper or `google.protobuf.Empty` is a request or a response.
- Every client call sets a deadline.
- A failed RPC ends with the canonical status code of its cause (`INVALID_ARGUMENT`, `NOT_FOUND`, `PERMISSION_DENIED`, `UNAVAILABLE`…), never with `OK` and an error inside the response message, nor with `UNKNOWN` for a known cause.
