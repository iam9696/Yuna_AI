# Technology: Kysely review

Code that uses Kysely is defective when:
- raw SQL joins values into a string instead of interpolating them in the `sql` tag, or `sql.raw` receives a value from input;
- the `Kysely` instance is not typed with a database interface covering the tables it queries, or database-filled and asymmetric columns lack `Generated<T>` or `ColumnType<S, I, U>`;
- a built query never reaches `execute`, `executeTakeFirst` or `executeTakeFirstOrThrow`, or the result of `executeTakeFirst` is used as if it could not be `undefined`;
- a query inside a transaction callback is built on `db` instead of `trx`;
- a migration types its argument with the application's database interface or imports application code.
