# Technology: Chakra UI

Constraints for interfaces that use Chakra UI 3:
- One `ChakraProvider`, at the root of the app, wraps everything and receives a `value` prop: `defaultSystem`, or the system returned by `createSystem`.
- The theme is customized with `createSystem(defaultConfig, defineConfig({ ... }))`; neither `extendTheme` nor a Chakra UI 2 theme object appears.
- A component with parts is assembled from its namespaced parts (`Dialog.Root`, `Dialog.Trigger`, `Dialog.Content`; `Menu.Root`, `Menu.Content`, `Menu.Item`); Chakra UI 2 exports such as `Modal`, `ModalOverlay` and `MenuList` are not imported.
- Every prop carries its Chakra UI 3 name: `colorPalette`, not `colorScheme`; `disabled`, `invalid`, `required` and `open`, not `isDisabled`, `isInvalid`, `isRequired` and `isOpen`.
