# Technology: pandas

Constraints for work using pandas:
- Use one .loc assignment on the target DataFrame instead of assigning through chained selections.
- Match a Series index to the intended destination labels when assigning it to a DataFrame column.
- Use isna() or notna() to identify pandas missing values rather than comparing them to a sentinel.
- Prevent null-key matches in pandas merge for joins that require null keys to remain unmatched.
