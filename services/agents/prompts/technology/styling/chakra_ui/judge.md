# Technology: Chakra UI review

An interface built with Chakra UI 3 is defective when:
- the app has no `ChakraProvider` at its root, has more than one, or passes it no `value` prop;
- the theme is customized with `extendTheme` or a Chakra UI 2 theme object instead of `createSystem` with `defineConfig`;
- a component with parts uses a Chakra UI 2 export (`Modal`, `ModalOverlay`, `MenuList`) instead of its namespaced parts;
- a component receives `colorScheme` or a boolean prop with the `is` prefix (`isDisabled`, `isInvalid`, `isRequired`, `isOpen`) instead of its Chakra UI 3 name.
