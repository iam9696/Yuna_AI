# Technology: TypeORM review

Code that uses TypeORM is defective when:
- it connects with `createConnection` or `getConnection`, or takes repositories from the global `getRepository` instead of an initialized `DataSource`;
- `synchronize` is `true` for a database that holds data to keep;
- a query builder condition has a value interpolated into its string instead of a named parameter;
- a single record is looked up with `findOne(id)`;
- an operation inside a transaction callback goes through the data source or a repository instead of the `manager` the callback receives.
