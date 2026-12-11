# Technology: Laravel review

An application written against Laravel 11 or later is defective when:
- it mass-assigns an attribute that the model's `$fillable` does not list;
- it calls `env()` outside the files of the `config` directory;
- a web-route form that sends POST, PUT, PATCH or DELETE lacks `@csrf`;
- a controller calls `$this->authorize` without using the `AuthorizesRequests` trait, or an authorization check bypasses policies and gates;
- it creates an HTTP Kernel or an exception Handler class, or registers routing, middleware or exception handling outside `bootstrap/app.php`;
- it changes the schema outside a migration that `php artisan migrate` applies.
