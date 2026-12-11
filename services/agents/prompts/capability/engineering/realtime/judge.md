# Capability: Realtime Engineering review

The work is defective when:
- An older incoming update can overwrite newer state.
- A reconnected consumer has no defined way to recover missed state changes.
- Recovery is claimed without comparing the reconnected consumer with authoritative state.
- Transport connection success is presented as proof that an update was processed.
