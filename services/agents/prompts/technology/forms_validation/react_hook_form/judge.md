# Technology: React Hook Form review

A form built with React Hook Form 7 is defective when:
- a controlled component is wired with `register` instead of `Controller` or `useController`, or a native input is not wired with `register`;
- a field has no entry in `defaultValues`, or its default is `undefined`;
- a form with a `resolver` also passes validation rules to `register`;
- submission bypasses `handleSubmit`, or the handler reads field values from the DOM;
- an item rendered from `useFieldArray` uses the index as its `key`;
- a component reads a `formState` property only inside a callback or an effect, never during render.
