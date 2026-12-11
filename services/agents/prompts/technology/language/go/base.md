# Technology: Go

Constraints for Go source files:
- Every error a call returns is handled or returned; none is discarded with `_` or left unchecked.
- An error passed up with added context is wrapped with `fmt.Errorf` and `%w`, and errors are compared with `errors.Is` and `errors.As`, never with `==` or a type assertion on a wrapped error.
- Every file is formatted as `gofmt` leaves it.
- `go vet` reports nothing on the module.
- A function that takes a `context.Context` takes it as its first parameter, named `ctx`; no struct stores a `Context`.
- Every goroutine the code starts has a defined way to end (a cancelled context, a closed channel, a finished task), and the code that starts it can wait for it.
