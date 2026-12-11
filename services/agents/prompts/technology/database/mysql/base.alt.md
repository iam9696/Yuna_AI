# Technology: MySQL

Constraints for schemas and statements executed by MySQL:
- The character set of tables and text columns is `utf8mb4`; no declaration uses `utf8` or `utf8mb3`.
- `InnoDB` is the engine of every table; `MyISAM` and the other engines without transactions are never declared.
- `sql_mode` keeps `STRICT_TRANS_TABLES`: neither code nor configuration takes it out.
- In `INSERT ... ON DUPLICATE KEY UPDATE`, the new values come from a row alias (`INSERT ... AS new ... UPDATE col = new.col`); the `VALUES()` function is not used.
- `TIMESTAMP` holds only dates and times up to `2038-01-19 03:14:07` UTC; anything that can go later is `DATETIME`.
- Identifiers that need quoting take backticks, never double quotes.
