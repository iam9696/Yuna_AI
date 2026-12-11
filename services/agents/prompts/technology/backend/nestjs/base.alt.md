# Technology: NestJS

Constraints for servers that target NestJS 11:
- When another module injects a provider, the provider's own module has it in `exports` and the other module imports that module.
- A class receives its dependencies as constructor parameters, and no provider is instantiated with `new`.
- Each request DTO is a class decorated with `class-validator`, enforced by a `ValidationPipe` set globally or on the route.
- Guards make the access decisions: `CanActivate` classes bound with `@UseGuards` or globally through `APP_GUARD`, with no access check written inside a controller.
- Wildcards in routes and middleware take the named Express 5 form, `*splat` or `{*splat}`.
- An expected failure is thrown as one of the built-in `HttpException` subclasses (`NotFoundException`, `BadRequestException` and so on) for the exception filter to answer.
