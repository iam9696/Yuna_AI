# Technology: SQLite

Stack constraints for artifacts targeting SQLite (database):
- WAL mode by default for concurrent reads; explicit transactions for writes.
- `INTEGER PRIMARY KEY` is the row id; do not assume sequential.
- No `REAL` for monetary values — use `INTEGER` cents or a `TEXT` decimal.
- Migration is forward-only; down migrations are not supported by the schema design.
