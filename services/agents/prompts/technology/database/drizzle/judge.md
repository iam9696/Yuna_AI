# Technology: Drizzle ORM review

Data access written against Drizzle ORM is defective when:
- a table mixes builders or column types from more than one dialect core module;
- `drizzle()` is imported from the subpath of a driver that the DATOS DE LA CORRIDA block does not declare among the dependencies;
- `drizzle.config.ts` does not export `defineConfig` from `drizzle-kit` with `dialect` set;
- a schema change has no migration from `drizzle-kit generate`, or reaches a shared or production database through `drizzle-kit push`;
- it calls `db.query` on a `drizzle()` instance that does not receive the schema and the relations of the tables it queries;
- it declares row types by hand instead of `$inferSelect` and `$inferInsert`.
