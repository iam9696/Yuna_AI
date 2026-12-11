# Technology: Bevy

Constraints for work using Bevy:
- Keep conflicting mutable Bevy Query accesses disjoint or access them sequentially through ParamSet.
- Insert or initialize each required Bevy resource before a system reads it through Res or ResMut.
- Treat Bevy Commands mutations as pending until the command queue has been applied.
- Declare Bevy schedule ordering between systems whose correctness depends on their execution order.
