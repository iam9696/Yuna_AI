# Technology: Polars

Constraints for work using Polars:
- Reference a newly created Polars column alias in a subsequent expression context, not as a sibling expression in the same with_columns call.
- Materialize a Polars LazyFrame with collect() at the point that an eager DataFrame is required.
- Handle Polars floating-point NaN with NaN-specific expressions rather than expecting null expressions to match it.
- Use the DataFrame returned by Polars with_columns rather than expecting the original frame to gain the columns in place.
