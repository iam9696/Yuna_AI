# Technology: dbt review

Work using dbt is defective when:
- a dbt model dependency uses a hard-coded physical relation name instead of ref().
- a declared dbt source uses a hard-coded physical relation name instead of source().
- a singular dbt data test returns passing records or a success flag instead of violating records.
- an incremental model renders invalid SQL for either outcome of is_incremental().
