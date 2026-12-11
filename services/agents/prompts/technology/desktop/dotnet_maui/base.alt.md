# Technology: Dotnet MAUI

Constraints for work using Dotnet MAUI:
- Use MainThread or the target object's Dispatcher for .NET MAUI UI operations originating in background callbacks.
- Match each compiled-binding scope's x:DataType to its actual source type in .NET MAUI.
- Remove a custom MAUI handler's native event subscriptions in DisconnectHandler.
- Read packaged raw assets with FileSystem.OpenAppPackageFileAsync rather than treating them as ordinary writable files.
