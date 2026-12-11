# Technology: shadcn/ui

Constraints for interfaces built with shadcn/ui:
- Components are added with the shadcn CLI (`npx shadcn@latest add <component>`), which writes their source into the project at the location `components.json` declares; no package of shadcn components is installed and none is copied by hand.
- A class list that joins a component's base classes with conditional classes or with the `className` received from the caller goes through the `cn()` helper (`clsx` with `tailwind-merge`), with the received `className` last.
- Text on a theme color uses that color's `-foreground` pair: `text-primary-foreground` on `bg-primary`, `text-card-foreground` on `bg-card`.
- Theming changes the CSS variables of the theme (in `:root` and in `.dark`), not the classes of the components.
- A new variant of a component is added to its `cva()` variants definition and selected by prop, not built from conditional class strings where the component is used.
