# Technology: Wails review

Work using Wails is defective when:
- a Wails 2 frontend call targets an unexported method or a struct instance absent from Bind.
- a Wails 2 Go runtime call receives a context unrelated to the application's lifecycle context.
- hand-edited Wails 2 binding signatures diverge from the Go methods they wrap.
- a disposed frontend subscriber retains its Wails 2 EventsOn listener.
