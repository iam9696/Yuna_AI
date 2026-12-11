# Technology: AdonisJS review

Code written against AdonisJS 6 is defective when:
- an import uses an `@ioc:` path;
- a route references its controller without a lazy import of the controller module;
- a controller action uses a request body that did not pass through `request.validateUsing` with a validator from `vine.compile`;
- it reads `process.env`, or reads with `env.get` a variable that `start/env.ts` does not declare;
- a middleware it writes is not registered in `start/kernel.ts`, or a named middleware is applied without the `middleware` collection;
- it changes the schema outside a Lucid migration that `node ace migration:run` applies.
