# Technology: Dotnet MAUI review

Work using Dotnet MAUI is defective when:
- a background callback accesses .NET MAUI UI objects without dispatching to their UI thread.
- a .NET MAUI compiled binding uses an x:DataType incompatible with its binding source.
- DisconnectHandler leaves native event subscriptions installed by the custom MAUI handler attached.
- a packaged MAUI raw asset is accessed under the assumption that it has an ordinary writable file path.
