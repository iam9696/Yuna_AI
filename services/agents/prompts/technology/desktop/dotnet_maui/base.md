# Technology: Dotnet MAUI

Constraints for work using Dotnet MAUI:
- Dispatch .NET MAUI UI access from background callbacks through MainThread or the target object's Dispatcher.
- Set x:DataType to the actual binding-source type for each .NET MAUI compiled-binding scope.
- Detach native event handlers installed by a custom .NET MAUI handler when its DisconnectHandler runs.
- Open packaged .NET MAUI raw assets through FileSystem.OpenAppPackageFileAsync instead of assuming an ordinary writable file path.
