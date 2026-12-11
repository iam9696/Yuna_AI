# Capability: ERP and CRM Integration review

A synchronization between business systems is defective when:
- a synchronized field declares no direction, neither an owning system nor writing on both sides;
- a field written on both sides has no conflict rule, or uses last-writer-wins without declaring that it discards the overwritten change;
- a unit, currency, enumeration or picklist value is passed untranslated, or a value with no mapping is replaced with a default;
- a record that fails to sync disappears without its reason, or a batch does not record how many records it read, wrote, skipped and failed;
- records are matched by name, or running the same synchronization again creates duplicates;
- the checkpoint moves before the batch is committed, or the synchronization has no stored checkpoint to read changes from.
