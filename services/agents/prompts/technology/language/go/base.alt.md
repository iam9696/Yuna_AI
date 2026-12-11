# Technology: Go

Constraints for code written in Go:
- A returned error is always dealt with or passed up; it is never assigned to `_` or ignored.
- Context added to an error goes through `fmt.Errorf` with `%w`, and checking an error uses `errors.Is` and `errors.As`, not `==` nor a type assertion on something wrapped.
- Each file matches the output of `gofmt`.
- `go vet` over the module finds nothing.
- A `context.Context` parameter comes first and is called `ctx`; a `Context` is never kept in a struct field.
- Each goroutine started has a known end (its context cancelled, its channel closed, its task done), and its starter has a way to wait for it.
