# Technology: Capacitor

Constraints for native apps built with Capacitor:
- After a new web build or a change of plugins, `npx cap sync` copies the web assets and the plugins into the native projects.
- Each plugin that needs a permission has it declared in the native projects: the usage description keys in `Info.plist` and the permissions in `AndroidManifest.xml`.
- Code that calls a native-only plugin first checks `Capacitor.isPluginAvailable()` or `Capacitor.isNativePlatform()`.
- Each listener added with `addListener` is removed through the handle it returns when it is no longer needed.
- Small data that must persist is stored with `@capacitor/preferences`, not in `localStorage`, which the operating system can clear.
