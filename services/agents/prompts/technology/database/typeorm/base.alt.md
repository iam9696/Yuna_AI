# Technology: TypeORM

Constraints for code that maps entities and runs queries with TypeORM:
- A single `DataSource`, started with `initialize()`, is the connection, and repositories are taken from `dataSource.getRepository`; there is no `createConnection`, `getConnection` or global `getRepository`.
- A database with data to keep has `synchronize: false`, and its schema evolves through migrations.
- Values in query builder conditions are named parameters (`where('user.name = :name', { name })`), never interpolated into the condition text.
- Looking up one record uses `findOneBy({ id })` or `findOne({ where: { id } })`, never `findOne(id)`.
- Transactions take the form `dataSource.transaction(async (manager) => ...)`, and each operation of the callback is made through that `manager`.
