# Technology: Laravel

Constraints for applications that target Laravel 11 and later:
- Every attribute the code mass-assigns with `create`, `fill` or `update` appears in the model's `$fillable`.
- Only files in the `config` directory call `env()`; everywhere else, values come from `config()`.
- A web-route form that sends POST, PUT, PATCH or DELETE carries `@csrf`.
- Authorization checks use policies or gates through `Gate::authorize`, the `can` middleware or `$user->can`; `$this->authorize` appears only in controllers that use the `AuthorizesRequests` trait.
- `bootstrap/app.php` holds routing, middleware and exception handling through `withRouting`, `withMiddleware` and `withExceptions`; the work creates no HTTP Kernel and no exception Handler class.
- The schema changes only through migrations, made with `php artisan make:migration` and run with `php artisan migrate`.
