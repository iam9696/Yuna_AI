# Technology: Sequelize review

Code that uses Sequelize is defective when:
- a value is interpolated into the SQL string of `sequelize.query` instead of passed through `replacements` or `bind`;
- `sync({ force: true })` or `sync({ alter: true })` runs against a database that holds data to keep;
- a query inside a managed transaction is called without `{ transaction: t }`;
- a where condition uses string operator keys, or `operatorsAliases` is configured;
- associated records are fetched with one query per item of a result instead of `include`.
