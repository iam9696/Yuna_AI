# Technology: Radix UI

Constraints for interfaces that use Radix UI Primitives:
- A primitive's parts (`Trigger`, `Portal`, `Overlay`, `Content`, `Item`) are always rendered within its `Root`.
- When a part has `asChild`, the component it wraps passes on the `ref` it is given and spreads all the props it receives onto a single DOM element.
- The state-dependent styles of a part select its data attributes (`data-state`, `data-disabled`, `data-highlighted`, `data-side`); component code does not copy that state into class names.
- A controlled part gets its value prop and its change handler together (`open` and `onOpenChange`, `value` and `onValueChange`, `checked` and `onCheckedChange`); an uncontrolled part takes `defaultOpen`, `defaultValue` or `defaultChecked`.
