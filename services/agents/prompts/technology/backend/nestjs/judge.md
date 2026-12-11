# Technology: NestJS review

A server written against NestJS 11 is defective when:
- a provider is injected in a module that does not import a module exporting it;
- a provider is created with `new` instead of being injected through the constructor;
- a request DTO has no `class-validator` decorators, or no `ValidationPipe` enforces it;
- a controller checks access inline instead of through a guard;
- a route or middleware path uses an unnamed wildcard;
- an expected failure is answered by building the response by hand instead of throwing an `HttpException` subclass.
