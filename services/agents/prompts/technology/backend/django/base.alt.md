# Technology: Django

Constraints for code that targets Django:
- A model change always comes with the migration that `makemigrations` produces for it, and `makemigrations --check` finds nothing pending.
- The production settings set `DEBUG = False`.
- The production settings put in `ALLOWED_HOSTS` every host name the site answers on.
- Each POST form in a template carries `{% csrf_token %}`, and no view authenticated by the session cookie is marked `csrf_exempt`.
- Inside an async view the ORM is reached through its async API (`aget`, `afirst`, `acount`, `async for`) or `sync_to_async`; no synchronous query runs there.
- Model fields point at the user model with `settings.AUTH_USER_MODEL` and code obtains it with `get_user_model()`; `User` is never imported from `django.contrib.auth.models`.
