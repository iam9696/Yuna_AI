# Technology: Radix UI

Constraints for interfaces built on Radix UI Primitives:
- Every part of a primitive (`Trigger`, `Portal`, `Overlay`, `Content`, `Item`) is rendered inside that primitive's `Root`.
- A component placed under a part with `asChild` forwards the `ref` it receives and spreads every received prop onto one DOM element.
- Styles for the state of a part target its data attributes (`data-state`, `data-disabled`, `data-highlighted`, `data-side`), not state copied by component code into class names.
- A controlled part receives its value prop together with its change handler (`open` with `onOpenChange`, `value` with `onValueChange`, `checked` with `onCheckedChange`); an uncontrolled one uses `defaultOpen`, `defaultValue` or `defaultChecked`.
