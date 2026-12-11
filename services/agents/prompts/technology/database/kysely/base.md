# Technology: Kysely

Constraints for code that builds and runs SQL with Kysely:
- Raw SQL is written with the `sql` template tag, whose interpolated values become parameters; identifiers go through `sql.ref`, `sql.table` or `sql.id`, and `sql.raw` never receives a value from input.
- The `Kysely` instance is typed with a database interface that lists every table; columns the database fills are `Generated<T>`, and columns whose select, insert and update types differ are `ColumnType<S, I, U>`.
- Every built query ends in `execute`, `executeTakeFirst` or `executeTakeFirstOrThrow`, and the result of `executeTakeFirst` is handled as possibly `undefined`.
- A transaction runs as `db.transaction().execute(async (trx) => ...)`, and every query inside the callback is built on `trx`, never on `db`.
- Each migration exports `up` and `down` functions that take `Kysely<any>` and import neither the application's database interface nor other application code.
