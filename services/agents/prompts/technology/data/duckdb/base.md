# Technology: DuckDB

Constraints for work using DuckDB:
- Use the same DuckDB connection for operations intended to share an unnamed in-memory database.
- Use INSERT INTO BY NAME when DuckDB insertion must match source columns to destination columns by name.
- Keep a Python data frame referenced through a DuckDB replacement scan available under the referenced variable name when the query resolves it.
- Supply read_csv column types explicitly for columns whose required type differs from DuckDB's sampled inference.
