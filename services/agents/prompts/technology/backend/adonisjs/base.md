# Technology: AdonisJS

Constraints for code written against AdonisJS 6:
- No import uses the `@ioc:` paths of AdonisJS 5; services come from `@adonisjs/core/services` and the package subpaths of AdonisJS 6.
- Routes reference controllers through a lazy import of the controller module, passed as `[Controller, 'method']`.
- A request body is validated with `request.validateUsing` and a VineJS validator built with `vine.compile`; the code uses the value it returns.
- Every environment variable is declared with its schema in `start/env.ts` and read through the `env` service, not `process.env`.
- Middleware is registered in `start/kernel.ts` as server, router or named middleware; named middleware is applied to routes through the `middleware` collection.
- Schema changes are Lucid migrations created with `node ace make:migration` and applied with `node ace migration:run`.
