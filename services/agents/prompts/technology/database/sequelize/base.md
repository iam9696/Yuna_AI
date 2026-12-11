# Technology: Sequelize

Constraints for code that models and queries a database with Sequelize:
- `sequelize.query` receives its values through the `replacements` or `bind` options; no value is interpolated into the SQL string.
- The schema changes through migrations; `sync({ force: true })` and `sync({ alter: true })` are not run against a database that holds data to keep.
- A managed transaction runs as `sequelize.transaction(async (t) => ...)`, and every query inside it receives `{ transaction: t }`.
- Where conditions use the `Op` symbols (`[Op.gt]`, `[Op.in]`, `[Op.like]`); no `operatorsAliases` are configured.
- Associated records read for each item of a result are loaded in the same query with `include`; no query runs per item.
