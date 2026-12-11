# Technology: MariaDB

Constraints for schemas and statements that run on MariaDB:
- Tables and text columns use the `utf8mb4` character set; `utf8` and `utf8mb3` are not declared.
- Every table uses the `InnoDB` engine; no table declares `MyISAM`, `Aria` or another engine without transactions.
- No code or configuration removes `STRICT_TRANS_TABLES` from `sql_mode`.
- `INSERT ... ON DUPLICATE KEY UPDATE` reads the new values with `VALUES(col)`; the MySQL row-alias form `INSERT ... AS new` is not written.
- The rows an `INSERT` or a `DELETE` affects are read back with its `RETURNING` clause, not with a second query.
- JSON values are read with `JSON_VALUE`, `JSON_QUERY` and `JSON_EXTRACT`; the MySQL `->` and `->>` operators are not written.
