# Technology: dbt

Constraints for work using dbt:
- Use ref() to address relations produced by dbt models rather than spelling their physical names.
- Address relations declared as dbt sources through source() rather than their physical names.
- Make each singular dbt data test return violating records as its SQL result.
- Produce valid incremental-model SQL for both outcomes of is_incremental().
