# Technology: Chakra UI

Constraints for interfaces built with Chakra UI 3:
- The app is wrapped once, at its root, in `ChakraProvider` with a `value` prop: the system `createSystem` returns, or `defaultSystem`.
- Theme customization goes through `createSystem(defaultConfig, defineConfig({ ... }))`; `extendTheme` and the theme objects of Chakra UI 2 are not used.
- Components with parts are composed from their namespaced parts (`Dialog.Root`, `Dialog.Trigger`, `Dialog.Content`; `Menu.Root`, `Menu.Content`, `Menu.Item`); the Chakra UI 2 exports (`Modal`, `ModalOverlay`, `MenuList`) are not used.
- Props use their Chakra UI 3 names: `colorPalette` instead of `colorScheme`, and `disabled`, `invalid`, `required` and `open` instead of `isDisabled`, `isInvalid`, `isRequired` and `isOpen`.
