# Technology: gRPC and Protocol Buffers review

`.proto` definitions and gRPC code are defective when:
- a `.proto` file does not open with its syntax declaration or its edition;
- a field number changes, is reused by another field, or a removed field leaves its number and name out of `reserved`;
- an enum's first value is not zero, or its zero value is not named after the enum with `_UNSPECIFIED`, or a value lacks the enum's prefix;
- an RPC does not take its own `<Method>Request` and return its own `<Method>Response`, shares a message with another RPC, or uses a scalar wrapper or `google.protobuf.Empty` as request or response;
- a client call is made without a deadline;
- a failure ends with `OK` and an error inside the response message, or with `UNKNOWN` when its cause is known.
