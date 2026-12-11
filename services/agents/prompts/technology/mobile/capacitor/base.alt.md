# Technology: Capacitor

Constraints for native apps packaged with Capacitor:
- Every new web build or plugin change is followed by `npx cap sync`, which copies the web assets and plugins into the native projects.
- A plugin that needs a permission gets it declared natively: its usage description keys in `Info.plist` and its permissions in `AndroidManifest.xml`.
- Before calling a plugin that exists only natively, the code checks `Capacitor.isPluginAvailable()` or `Capacitor.isNativePlatform()`.
- A listener registered with `addListener` is released through its returned handle once it is not needed.
- Small values that must survive between launches go to `@capacitor/preferences`; `localStorage`, which the operating system can clear, is not used for them.
