# Technology: Storybook

Constraints for the component stories that Storybook renders:
- A story file name ends in `.stories.ts` or `.stories.tsx`, or in `.stories.js` or `.stories.jsx` when there is no TypeScript, and the `stories` globs of the main configuration match it.
- The default export of a story file is the meta and names its `component`; each named export is a story object that takes its props from `args`; `Template.bind({})` functions are not stories here.
- `framework` in the main configuration is the Storybook framework package listed by the DATOS DE LA CORRIDA block.
- Interactions live in the `play` function: queries go through the canvas, and each `userEvent` call and each `expect` call is awaited; they are imported from `storybook/test` from Storybook 9 on, and from `@storybook/test` in Storybook 8.
- Decorators at story, meta or preview level provide what a component needs around it (providers, wrappers, surrounding layout); the component is never edited to suit its stories.
