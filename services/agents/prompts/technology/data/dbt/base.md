# Technology: dbt

Constraints for work using dbt:
- Resolve dbt model relations with ref() instead of hard-coded physical relation names.
- Resolve declared dbt source relations with source() instead of hard-coded physical relation names.
- Write singular dbt data tests as SQL queries returning the records that violate the assertion.
- Keep an incremental model's SQL valid both when is_incremental() is true and when it is false.
