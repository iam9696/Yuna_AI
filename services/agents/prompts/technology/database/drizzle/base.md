# Technology: Drizzle ORM

Constraints for data access written against Drizzle ORM:
- Tables are declared with the table builder of the database dialect, `pgTable`, `mysqlTable` or `sqliteTable`, and column types from the same core module.
- `drizzle()` is imported from the subpath of the driver the DATOS DE LA CORRIDA block declares among the dependencies, such as `drizzle-orm/node-postgres` or `drizzle-orm/better-sqlite3`.
- `drizzle.config.ts` exports `defineConfig({ dialect, schema, out, dbCredentials })` from `drizzle-kit`, with `dialect` set.
- Schema changes become SQL migrations with `drizzle-kit generate` and are applied with `drizzle-kit migrate` or `migrate()`; `drizzle-kit push` is not how changes reach a shared or production database.
- Relational queries through `db.query` run on a `drizzle()` instance that receives the schema and the relations declared for those tables.
- Row types come from the table with `typeof table.$inferSelect` and `typeof table.$inferInsert`, not from hand-written interfaces.
