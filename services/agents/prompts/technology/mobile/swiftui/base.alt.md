# Technology: SwiftUI

Constraints for SwiftUI interfaces:
- A view declares its `@State` properties as `private`; whatever its parent hands it comes in as a plain property or a `@Binding`.
- From a deployment target of iOS 17 or macOS 14 on, the model types views observe are marked with the `@Observable` macro; the view that creates a model keeps it in `@State`, and the views that receive it take it as a plain property, as `@Bindable` or through `@Environment`.
- `NavigationStack` or `NavigationSplitView` carries the navigation; `NavigationView`, deprecated since iOS 16, does not appear.
- The `.task` modifier holds the asynchronous work a view starts on appearing; no `Task` is created inside `onAppear` for it.
- Each `ForEach` and `List` over a collection identifies its elements through `Identifiable` or an `id` key path to a stable, unique value; collection indices and `\.self` over values that may repeat are not used.
