# Technology: gRPC and Protocol Buffers

Constraints for `.proto` definitions and the gRPC code generated from them:
- The first statement of each `.proto` file is its syntax declaration (`syntax = "proto3";`) or its edition.
- Field numbers never change and are never given to another field; a field that is removed leaves its number and its name in `reserved`.
- Every enum starts with a zero value named after the enum in UPPER_SNAKE_CASE plus `_UNSPECIFIED` (`enum JobStatus` opens with `JOB_STATUS_UNSPECIFIED = 0`), and all its values share that prefix.
- An RPC has a request message of its own, `<Method>Request`, and a response message of its own, `<Method>Response`; two RPCs never share a message, and neither a scalar wrapper nor `google.protobuf.Empty` is used as request or response.
- The client gives every call a deadline.
- A failing RPC returns the canonical status code that matches its cause (`INVALID_ARGUMENT`, `NOT_FOUND`, `PERMISSION_DENIED`, `UNAVAILABLE`…); it never returns `OK` with an error in the response message, and never `UNKNOWN` when the cause is known.
