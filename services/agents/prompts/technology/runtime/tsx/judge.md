# Technology: tsx review

A tsx setup is defective when:
- no `tsc --noEmit` step checks the types that tsx does not check;
- `isolatedModules` is off, a type-only import is written without `import type`, or code relies on `emitDecoratorMetadata`;
- a script other than the development one runs `tsx watch`;
- tsx is installed globally, or invoked from outside the project's installation.
