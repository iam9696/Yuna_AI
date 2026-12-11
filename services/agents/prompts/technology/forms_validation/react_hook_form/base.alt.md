# Technology: React Hook Form

Constraints for forms written with React Hook Form 7:
- Native inputs are wired with `{...register('name')}`; controlled components are wired through `Controller` or `useController`, and `register` is never used for them.
- Every field gets a default in the `defaultValues` of `useForm`, and no default is `undefined`.
- When a schema validates the form, it comes in through `resolver`, and none of that form's `register` calls adds validation rules.
- Submission goes through `handleSubmit(onValid)`; the handler uses the values passed to it and never reads them from the DOM.
- Items rendered from `useFieldArray` take `field.id` as their `key`; the index is never the key.
- A component reads the `formState` properties it needs (`errors`, `isSubmitting`, `isDirty`…) while rendering, destructured from `formState`.
