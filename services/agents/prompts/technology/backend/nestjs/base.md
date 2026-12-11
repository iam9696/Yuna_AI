# Technology: NestJS

Constraints for servers written against NestJS 11:
- A provider injected outside its module is listed in that module's `exports`, and the consuming module imports it.
- Dependencies reach a class through its constructor parameters; providers are never created with `new`.
- Request DTOs are classes with `class-validator` decorators, and a `ValidationPipe`, global or on the route, enforces them.
- Access decisions are guards, `CanActivate` classes applied with `@UseGuards` or registered globally with `APP_GUARD`; controllers do not check access inline.
- Route and middleware wildcards use the named form of Express 5 (`*splat`, `{*splat}`).
- Expected failures throw the built-in `HttpException` subclasses (`NotFoundException`, `BadRequestException` and the like), and the exception filter turns them into the response.
