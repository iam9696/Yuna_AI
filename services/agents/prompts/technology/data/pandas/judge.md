# Technology: pandas review

Work using pandas is defective when:
- a DataFrame update relies on assignment through chained indexing.
- a Series-to-column assignment assumes positional matching despite different index labels.
- missing pandas values are detected through equality with a missing-value sentinel.
- pandas merge matches null keys despite a requirement to leave those keys unmatched.
