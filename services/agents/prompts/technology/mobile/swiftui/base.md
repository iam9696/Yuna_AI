# Technology: SwiftUI

Constraints for interfaces written with SwiftUI:
- `@State` properties are `private` to the view that declares them; a value a parent passes in arrives as a plain property or a `@Binding`.
- With a deployment target of iOS 17, macOS 14 or later, model types the views observe use the `@Observable` macro; the view that creates the model holds it in `@State`, and a view that receives it takes it as a plain property, as `@Bindable` or from `@Environment`.
- Navigation uses `NavigationStack` or `NavigationSplitView`; `NavigationView`, deprecated since iOS 16, is not used.
- Asynchronous work a view starts when it appears goes in the `.task` modifier, not in a `Task` created inside `onAppear`.
- `ForEach` and `List` over a collection use `Identifiable` elements or an `id` key path to a stable, unique value, never the indices of the collection or `\.self` over values that can repeat.
