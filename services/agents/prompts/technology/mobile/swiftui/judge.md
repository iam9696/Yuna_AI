# Technology: SwiftUI review

An interface written with SwiftUI is defective when:
- a `@State` property is not `private`, or a value the parent passes in is held in `@State` instead of a plain property or a `@Binding`;
- with a deployment target of iOS 17, macOS 14 or later, a model type the views observe uses `ObservableObject` and `@Published` instead of the `@Observable` macro, or a view holds the model it creates other than in `@State`;
- the code uses `NavigationView` instead of `NavigationStack` or `NavigationSplitView`;
- asynchronous work a view starts on appearing is created as a `Task` inside `onAppear` instead of the `.task` modifier;
- a `ForEach` or `List` identifies its elements by the collection indices or by `\.self` over values that can repeat.
