# Technology: Laravel

Constraints for applications written against Laravel 11 and later:
- A model filled through `create`, `fill` or `update` lists those attributes in its `$fillable` property.
- `env()` is called only inside the files of the `config` directory; the rest of the code reads `config()`.
- Every POST, PUT, PATCH or DELETE form of a web route includes `@csrf`.
- Authorization goes through policies or gates called with `Gate::authorize`, the `can` middleware or `$user->can`; `$this->authorize` is used only in a controller that uses the `AuthorizesRequests` trait.
- Routing, middleware and exception handling are configured in `bootstrap/app.php` with `withRouting`, `withMiddleware` and `withExceptions`; no HTTP Kernel or exception Handler class is created.
- Schema changes are migrations created with `php artisan make:migration` and applied with `php artisan migrate`.
