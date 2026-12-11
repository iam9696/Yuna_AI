# Technology: Polars review

Work using Polars is defective when:
- a sibling with_columns expression reads a column alias introduced in that same context.
- a LazyFrame is supplied where an eager DataFrame is required without materializing it.
- a Polars null expression is expected to detect or replace floating-point NaN.
- with_columns is called without using its result while later code expects the original frame to contain the new columns.
