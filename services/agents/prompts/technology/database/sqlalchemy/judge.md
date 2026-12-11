# Technology: SQLAlchemy review

Code that uses SQLAlchemy 2.0 is defective when:
- an ORM query uses `session.query()` instead of `select()` with `session.execute()` or `session.scalars()`;
- a plain string reaches `execute`, or a value is formatted into the text of a `text()` statement instead of bound as a `:name` parameter;
- a write is never committed with `session.commit()` or a `session.begin()` block;
- a `Session` outlives its unit of work, is left unclosed, or is shared between threads, tasks or requests;
- a mapped class is declared with `declarative_base()` or with `Column` attributes without `Mapped[...]` annotations;
- code on an `AsyncSession` reads a relationship that the query did not load eagerly and that is not read through an awaitable attribute.
