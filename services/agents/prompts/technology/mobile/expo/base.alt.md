# Technology: Expo

Constraints for apps that run on Expo:
- A package with native code is installed with `npx expo install`, at the version the project's Expo SDK expects; `npx expo install --check` finds no incompatible package.
- The app config (`app.json` or `app.config.js` / `app.config.ts`) and its config plugins hold the native configuration; nothing is edited by hand in the `android` and `ios` directories that `npx expo prebuild` produces.
- The app config declares each permission a module uses: the iOS usage description under `ios.infoPlist` or through the module's config plugin, the Android permission under `android.permissions` or through that plugin.
- The only `process.env` variables the app code reads are those named with the `EXPO_PUBLIC_` prefix.
- An `EXPO_PUBLIC_` variable is always read with dot notation and its complete static name (`process.env.EXPO_PUBLIC_NAME`); no destructuring, no computed key.
