# Technology: Django

Constraints for code written against Django:
- Every model change ships with the migration `makemigrations` generates for it; `makemigrations --check` reports no pending change.
- `DEBUG` is `False` in the production settings.
- `ALLOWED_HOSTS` in the production settings lists the host names the site is served under.
- Every POST form a template renders includes `{% csrf_token %}`; `csrf_exempt` is not applied to views authenticated by the session cookie.
- Async views query the ORM with its async methods (`aget`, `afirst`, `acount`, `async for`) or through `sync_to_async`, never with a synchronous query.
- The user model is referenced through `settings.AUTH_USER_MODEL` in model fields and `get_user_model()` in code, never by importing `User` from `django.contrib.auth.models`.
