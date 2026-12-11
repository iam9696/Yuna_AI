# Technology: React Hook Form

Constraints for forms built with React Hook Form 7:
- A native input is connected with `{...register('name')}`; a controlled component is connected through `Controller` or `useController`, never through `register`.
- `useForm` receives `defaultValues` for every field, none of them `undefined`.
- A form validated by a schema receives it through `resolver`, and `register` carries no validation rules for that form.
- The form submits through `handleSubmit(onValid)`, and the handler works with the values it receives, never reading them from the DOM.
- Each item rendered from `useFieldArray` uses `field.id` as its `key`, never the index.
- The `formState` properties a component needs (`errors`, `isSubmitting`, `isDirty`…) are read during render by destructuring them from `formState`.
