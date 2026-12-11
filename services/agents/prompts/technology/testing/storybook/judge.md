# Technology: Storybook review

A Storybook story file is defective when:
- its name ends in neither `.stories.ts`, `.stories.tsx`, `.stories.js` nor `.stories.jsx`, or no `stories` glob of the main configuration matches it;
- it has no default export naming its `component`, a named export is a function or a `Template.bind({})` instead of a story object, or a story sets its props outside `args`;
- the main configuration declares no `framework`, or one that the DATOS DE LA CORRIDA block does not list;
- a `play` function leaves a `userEvent` or `expect` call unawaited, queries outside the canvas, or imports them from a module other than the one for the Storybook version that the DATOS DE LA CORRIDA block lists;
- the component is edited to fit its stories instead of receiving its context through decorators.
