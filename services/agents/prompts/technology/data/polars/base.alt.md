# Technology: Polars

Constraints for work using Polars:
- Use a later expression context to read a column alias newly introduced by with_columns.
- Call collect() on the LazyFrame when the consuming operation requires an eager Polars DataFrame.
- Use Polars NaN expressions for floating-point NaN values instead of treating them as nulls.
- Retain the result of with_columns when subsequent Polars operations need the added columns.
