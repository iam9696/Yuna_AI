# Technology: MySQL

Constraints for schemas and statements that run on MySQL:
- Tables and text columns use the `utf8mb4` character set; `utf8` and `utf8mb3` are not declared.
- Every table uses the `InnoDB` engine; no table declares `MyISAM` or another engine without transactions.
- No code or configuration removes `STRICT_TRANS_TABLES` from `sql_mode`.
- `INSERT ... ON DUPLICATE KEY UPDATE` reads the new values through a row alias (`INSERT ... AS new ... UPDATE col = new.col`), not through `VALUES()`.
- A date and time that can fall after `2038-01-19 03:14:07` UTC is stored as `DATETIME`, not `TIMESTAMP`.
- An identifier that needs quoting goes between backticks; double quotes are not used around identifiers.
