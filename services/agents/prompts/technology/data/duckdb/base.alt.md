# Technology: DuckDB

Constraints for work using DuckDB:
- Keep operations on one unnamed in-memory DuckDB database on the same connection.
- Choose DuckDB INSERT INTO BY NAME for insertion whose column correspondence is name-based.
- Retain the named Python data frame in scope while DuckDB resolves its replacement scan.
- Declare read_csv types for columns that DuckDB sampling would infer differently from their required type.
