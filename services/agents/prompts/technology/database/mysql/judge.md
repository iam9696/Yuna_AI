# Technology: MySQL review

Schemas and statements that run on MySQL are defective when:
- a table, text column or connection declares `utf8` or `utf8mb3`;
- a table declares `MyISAM` or another engine without transactions;
- code or configuration sets `sql_mode` without `STRICT_TRANS_TABLES`;
- an `INSERT ... ON DUPLICATE KEY UPDATE` reads the new values with `VALUES()`;
- a `TIMESTAMP` column holds a date and time that can fall after `2038-01-19 03:14:07` UTC;
- an identifier is quoted with double quotes instead of backticks.
