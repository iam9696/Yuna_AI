# Technology: MariaDB

Constraints for schemas and statements executed by MariaDB:
- The character set of tables and text columns is `utf8mb4`; no declaration uses `utf8` or `utf8mb3`.
- `InnoDB` is the engine of every table; `MyISAM`, `Aria` and the other engines without transactions are never declared.
- `sql_mode` keeps `STRICT_TRANS_TABLES`: neither code nor configuration takes it out.
- In `INSERT ... ON DUPLICATE KEY UPDATE`, the new values come from `VALUES(col)`; there is no `INSERT ... AS new` row alias as in MySQL.
- An `INSERT` or `DELETE` whose affected rows are needed returns them with `RETURNING`; no follow-up query fetches them.
- Inside a JSON column, values come out through `JSON_VALUE`, `JSON_QUERY` and `JSON_EXTRACT`, never through the MySQL `->` or `->>` operators.
