# Technology: Expo review

An app built with Expo is defective when:
- a package with native code is at a version other than the one its Expo SDK expects, as `npx expo install --check` reports;
- native configuration is written by hand into the `android` or `ios` directories that `npx expo prebuild` generates instead of the app config;
- a module uses a permission the app config does not declare, with its iOS usage description and its Android permission;
- app code reads a `process.env` variable whose name does not start with `EXPO_PUBLIC_`;
- an `EXPO_PUBLIC_` variable is read through destructuring, a computed key or anything other than its full static name with dot notation.
