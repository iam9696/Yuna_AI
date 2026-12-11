# Technology: Wails

Constraints for work using Wails:
- In Wails 2, expose frontend-callable Go methods as exported methods on struct instances registered in Bind.
- In Wails 2, pass the application context supplied to lifecycle callbacks to Go runtime calls rather than an unrelated context.
- Use Wails 2 generated JavaScript bindings for Go calls instead of editing their generated signatures by hand.
- In Wails 2, call the cancellation function returned by EventsOn when its frontend subscriber is disposed.
