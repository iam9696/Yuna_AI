# Technology: Django review

Code written against Django is defective when:
- a model change has no migration, so `makemigrations --check` reports a pending change;
- the production settings leave `DEBUG` on;
- the production settings leave out of `ALLOWED_HOSTS` a host name the site is served under;
- a POST form in a template lacks `{% csrf_token %}`, or a view authenticated by the session cookie is marked `csrf_exempt`;
- an async view runs a synchronous ORM query outside `sync_to_async`;
- it imports `User` from `django.contrib.auth.models` instead of referencing `settings.AUTH_USER_MODEL` or `get_user_model()`.
