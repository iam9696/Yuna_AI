# Technology: React Native

Constraints for apps written with React Native:
- The interface is built from React Native components (`View`, `Text`, `Image`, `Pressable`, `TextInput`); no DOM element (`div`, `span`, `button`, `img`) is rendered.
- Every string the interface renders is a child of a `Text` component.
- Styles are JavaScript objects, created with `StyleSheet.create` or as plain objects, with camelCase property names and unitless numbers for lengths; no CSS file, `className` or unit string such as `px` is used.
- A long or unbounded list of data is rendered with `FlatList` or `SectionList`, with a `keyExtractor` or a unique `key` per item, never by mapping it inside a `ScrollView`.
- Behavior that differs between iOS and Android is selected with `Platform.OS`, `Platform.select` or the `.ios` and `.android` file extensions.
