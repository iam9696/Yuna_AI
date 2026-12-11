# Technology: SQLAlchemy

Constraints for code that maps and queries a database with SQLAlchemy 2.0:
- ORM queries are built with `select()` and run with `session.execute()` or `session.scalars()`; the legacy `session.query()` API is not used.
- Textual SQL goes through `text()` with `:name` bound parameters whose values are passed separately; no plain string is passed to `execute` and no value is formatted into the SQL text.
- Writes are committed explicitly, with `session.commit()` or inside a `session.begin()` block; nothing relies on autocommit.
- A `Session` lives for one unit of work, opened as a context manager and closed at its end; no `Session` is shared between threads, tasks or requests.
- Mapped classes derive from a `DeclarativeBase` subclass and declare their columns as `Mapped[...]` annotations with `mapped_column()`.
- With `AsyncSession`, relationships the code reads are loaded eagerly in the query (`selectinload`, `joinedload`) or through awaitable attributes; no lazy load is triggered by plain attribute access.
