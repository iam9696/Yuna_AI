# Technology: React Native review

An app written with React Native is defective when:
- a component renders a DOM element (`div`, `span`, `button`, `img`) instead of a React Native component;
- a string is rendered outside a `Text` component;
- a style uses a CSS file, a `className`, a non-camelCase property name or a length with a unit string such as `px`;
- a long or unbounded list of data is mapped inside a `ScrollView`, or a `FlatList` or `SectionList` has no `keyExtractor` and no unique `key` per item;
- behavior that differs between iOS and Android is chosen by any means other than `Platform.OS`, `Platform.select` or the `.ios` and `.android` file extensions.
