# Technology: Expo

Constraints for apps built with Expo:
- Packages with native code are at the version the project's Expo SDK expects: they are added with `npx expo install`, and `npx expo install --check` reports none as incompatible.
- Native configuration lives in the app config (`app.json` or `app.config.js` / `app.config.ts`) and its config plugins; the `android` and `ios` directories that `npx expo prebuild` generates are never edited by hand.
- Every permission a module uses is declared in the app config: its iOS usage description under `ios.infoPlist` or through the module's config plugin, and its Android permission under `android.permissions` or through the same plugin.
- App code reads from `process.env` only variables whose name starts with `EXPO_PUBLIC_`.
- Each `EXPO_PUBLIC_` variable is read by its full static name with dot notation (`process.env.EXPO_PUBLIC_NAME`), never through destructuring or a computed key.
