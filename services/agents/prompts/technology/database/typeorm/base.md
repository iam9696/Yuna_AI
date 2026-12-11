# Technology: TypeORM

Constraints for code that maps and queries a database with TypeORM:
- The connection is a `DataSource` created once and started with `initialize()`, and repositories come from `dataSource.getRepository`; `createConnection`, `getConnection` and the global `getRepository` are not used.
- `synchronize` is `false` for any database that holds data to keep; its schema changes through migrations.
- Query builder conditions take values as named parameters (`where('user.name = :name', { name })`); no value is interpolated into the condition string.
- A single record is found with `findOneBy({ id })` or `findOne({ where: { id } })`; `findOne(id)` is not used.
- A transaction runs as `dataSource.transaction(async (manager) => ...)`, and every operation inside it goes through the `manager` it receives.
