# Technology: React Native

Constraints for apps built on React Native:
- Only React Native components (`View`, `Text`, `Image`, `Pressable`, `TextInput`) make up the interface; DOM elements (`div`, `span`, `button`, `img`) are never rendered.
- A string on screen is always rendered inside a `Text` component.
- A style is a JavaScript object, from `StyleSheet.create` or written plainly, whose property names are camelCase and whose lengths are numbers without unit; CSS files, `className` and unit strings such as `px` are not used.
- `FlatList` or `SectionList` renders any long or unbounded list of data, with a `keyExtractor` or a unique `key` for each item; a `ScrollView` never maps over such a list.
- `Platform.OS`, `Platform.select` or the `.ios` and `.android` file extensions choose the behavior that differs between iOS and Android.
