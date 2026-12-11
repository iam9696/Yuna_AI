# Technology: Kysely

Constraints for code that composes and executes SQL through Kysely:
- Hand-written SQL uses the `sql` template tag, which sends each interpolated value as a parameter; identifiers pass through `sql.ref`, `sql.table` or `sql.id`, and nothing from input reaches `sql.raw`.
- `Kysely` is instantiated with a database interface covering every table; database-filled columns are `Generated<T>`, and a column with different select, insert and update types is `ColumnType<S, I, U>`.
- No built query is left without `execute`, `executeTakeFirst` or `executeTakeFirstOrThrow`, and code reading `executeTakeFirst` allows for `undefined`.
- Transactions take the form `db.transaction().execute(async (trx) => ...)`, with each query of the callback built from `trx` and none from `db`.
- A migration exports `up` and `down` taking `Kysely<any>`, and imports neither the application's database interface nor any other application module.
