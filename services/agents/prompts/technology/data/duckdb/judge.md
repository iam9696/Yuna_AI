# Technology: DuckDB review

Work using DuckDB is defective when:
- operations expected to share an unnamed in-memory database open independent DuckDB connections.
- an insertion requiring name-based column correspondence relies on DuckDB's positional insertion.
- a DuckDB replacement scan refers to a Python data frame name that is unavailable during resolution.
- read_csv relies on sampled inference for a column whose required type differs from the inferred type.
