# Technology: AdonisJS

Constraints for code that targets AdonisJS 6:
- The `@ioc:` import paths of AdonisJS 5 do not appear; services are imported from `@adonisjs/core/services` and the AdonisJS 6 package subpaths.
- A route points at its controller with `[Controller, 'method']`, where `Controller` is a lazy import of the controller module.
- Request bodies go through `request.validateUsing` with a VineJS validator from `vine.compile`, and the code works on the value that call returns.
- Each environment variable has its schema in `start/env.ts` and is read with the `env` service; `process.env` is not read.
- `start/kernel.ts` registers every middleware, as server, router or named; routes take named middleware from the `middleware` collection.
- The schema changes through Lucid migrations: `node ace make:migration` creates them and `node ace migration:run` applies them.
