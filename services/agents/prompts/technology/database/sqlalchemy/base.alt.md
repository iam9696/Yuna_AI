# Technology: SQLAlchemy

Constraints for code that maps tables and runs queries with SQLAlchemy 2.0:
- Queries through the ORM are `select()` constructs executed with `session.execute()` or `session.scalars()`; `session.query()` and the rest of the legacy API stay unused.
- SQL written as text is wrapped in `text()`, with `:name` bound parameters and their values handed over apart; `execute` never gets a bare string, and values are never formatted into the SQL.
- Every write is committed on purpose, by `session.commit()` or by a `session.begin()` block; there is no reliance on autocommit.
- Each `Session` covers a single unit of work: it opens as a context manager and closes when that work ends, and threads, tasks or requests never share one.
- Mapped classes inherit from a subclass of `DeclarativeBase`, and each column is a `Mapped[...]` annotation set with `mapped_column()`.
- Under `AsyncSession`, every relationship the code reads arrives eagerly with the query (`selectinload`, `joinedload`) or via awaitable attributes; a plain attribute access never sets off a lazy load.
