# Technology: Bevy

Constraints for work using Bevy:
- Use disjoint filters or sequential ParamSet access for Bevy queries with conflicting mutable component access.
- Make required resources available in the Bevy World before their Res or ResMut consumers run.
- Read Bevy World changes queued through Commands only after deferred commands have been applied.
- Express required execution precedence through Bevy schedule ordering for dependent systems.
