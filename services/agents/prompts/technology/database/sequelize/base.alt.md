# Technology: Sequelize

Constraints for code that defines models and runs queries with Sequelize:
- Values reach `sequelize.query` only through its `replacements` or `bind` options; the SQL string never has values interpolated into it.
- Migrations are how the schema changes; a database with data to keep never sees `sync({ force: true })` or `sync({ alter: true })`.
- Managed transactions take the form `sequelize.transaction(async (t) => ...)`, and each query in the callback is passed `{ transaction: t }`.
- Conditions in `where` are written with `Op` symbols (`[Op.gt]`, `[Op.in]`, `[Op.like]`), and `operatorsAliases` stays unconfigured.
- When each item of a result needs its associated records, they come in the same query through `include`, not from one query per item.
