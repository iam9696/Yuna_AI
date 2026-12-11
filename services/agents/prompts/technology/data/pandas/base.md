# Technology: pandas

Constraints for work using pandas:
- Update a pandas DataFrame through a single .loc assignment rather than chained indexing.
- Account for pandas label alignment when assigning a Series to a DataFrame column instead of assuming positional assignment.
- Detect missing pandas values with isna() or notna(), not equality comparisons to a missing-value sentinel.
- Exclude null keys from pandas merge matching when the required join semantics leave null keys unmatched.
