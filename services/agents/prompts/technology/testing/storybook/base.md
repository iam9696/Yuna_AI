# Technology: Storybook

Constraints for component stories written for Storybook:
- Story files end in `.stories.ts` or `.stories.tsx`, or `.stories.js` or `.stories.jsx` without TypeScript, and fall under the `stories` globs of the Storybook main configuration.
- Each story file has a default export, the meta, naming its `component`, and every named export is a story object whose props come from `args`; no story is a `Template.bind({})` function.
- The main configuration declares `framework` with the Storybook framework package that the DATOS DE LA CORRIDA block lists.
- Interactions are written in the `play` function: elements are queried through the canvas, and every `userEvent` and `expect` call is awaited; both come from `storybook/test` from Storybook 9, and from `@storybook/test` in Storybook 8.
- The context a component needs (providers, wrappers, surrounding layout) is supplied with decorators at story, meta or preview level; the component itself is not changed for its stories.
