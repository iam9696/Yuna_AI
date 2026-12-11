# Technology: Go review

Go code is defective when:
- it discards a returned error with `_` or never checks it;
- it adds context to an error without `%w`, or compares errors with `==` or a type assertion instead of `errors.Is` or `errors.As`;
- a file differs from what `gofmt` leaves;
- `go vet` reports something on the module;
- a `context.Context` parameter is not the first one or not named `ctx`, or a struct stores a `Context`;
- it starts a goroutine with no defined way to end or no way for its starter to wait for it.
