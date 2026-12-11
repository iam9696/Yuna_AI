# Technology: shadcn/ui review

An interface built with shadcn/ui is defective when:
- a component enters the project from an installed package or a hand copy instead of the shadcn CLI and the location `components.json` declares;
- a component joins its base classes with conditional classes or the caller's `className` without `cn()`, or places the caller's `className` before its own classes;
- text on a theme color does not use that color's `-foreground` pair, such as text other than `text-primary-foreground` on `bg-primary`;
- the theme is changed by editing component classes instead of the theme's CSS variables in `:root` and `.dark`;
- a variant is assembled from conditional class strings at the call site instead of the component's `cva()` variants definition.
