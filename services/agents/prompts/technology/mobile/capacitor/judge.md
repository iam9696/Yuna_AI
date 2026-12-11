# Technology: Capacitor review

A native app built with Capacitor is defective when:
- a web build or a plugin change reaches the native builds without `npx cap sync`;
- a plugin that needs a permission lacks its usage description key in `Info.plist` or its permission in `AndroidManifest.xml`;
- a native-only plugin is called without first checking `Capacitor.isPluginAvailable()` or `Capacitor.isNativePlatform()`;
- a listener added with `addListener` is never removed through the handle it returns;
- small data that must persist between launches is kept in `localStorage` instead of `@capacitor/preferences`.
