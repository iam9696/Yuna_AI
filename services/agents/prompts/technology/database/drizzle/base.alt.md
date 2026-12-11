# Technology: Drizzle ORM

Constraints for data access built on Drizzle ORM:
- Each table uses its dialect's builder, `pgTable`, `mysqlTable` or `sqliteTable`, with column types taken from that same core module.
- The `drizzle()` import comes from the subpath of a driver that the DATOS DE LA CORRIDA block lists among the dependencies, for example `drizzle-orm/node-postgres` or `drizzle-orm/better-sqlite3`.
- The `drizzle.config.ts` file exports `defineConfig({ dialect, schema, out, dbCredentials })` imported from `drizzle-kit`, and `dialect` is always given.
- A schema change turns into SQL migrations through `drizzle-kit generate` and is applied by `drizzle-kit migrate` or `migrate()`; a shared or production database never receives changes through `drizzle-kit push`.
- `db.query` relational queries need a `drizzle()` instance given the schema together with the relations declared for its tables.
- Types for rows are `typeof table.$inferSelect` and `typeof table.$inferInsert`; no interface is written by hand for them.
