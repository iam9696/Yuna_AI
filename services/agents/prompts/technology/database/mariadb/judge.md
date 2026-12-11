# Technology: MariaDB review

Schemas and statements that run on MariaDB are defective when:
- a table, text column or connection declares `utf8` or `utf8mb3`;
- a table declares `MyISAM`, `Aria` or another engine without transactions;
- code or configuration sets `sql_mode` without `STRICT_TRANS_TABLES`;
- an `INSERT ... ON DUPLICATE KEY UPDATE` uses the MySQL row alias `INSERT ... AS new`;
- the rows an `INSERT` or `DELETE` affects are fetched again with a second query instead of `RETURNING`;
- an expression reads a JSON column with `->` or `->>`.
