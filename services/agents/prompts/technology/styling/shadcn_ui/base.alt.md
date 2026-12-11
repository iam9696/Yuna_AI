# Technology: shadcn/ui

Constraints for interfaces that use shadcn/ui:
- The shadcn CLI (`npx shadcn@latest add <component>`) adds each component, writing its source into the project where `components.json` says; components are never installed from a package nor copied by hand.
- When a component's base classes are joined with conditional classes or with the caller's `className`, the join goes through the `cn()` helper (`clsx` plus `tailwind-merge`), and the caller's `className` comes last.
- Whatever text sits on a theme color takes its `-foreground` pair: `text-primary-foreground` over `bg-primary`, `text-card-foreground` over `bg-card`.
- The theme is changed in its CSS variables (under `:root` and `.dark`); component classes are left as they are.
- Each new variant of a component goes into its `cva()` variants definition and is picked by prop; call sites do not assemble it from conditional class strings.
