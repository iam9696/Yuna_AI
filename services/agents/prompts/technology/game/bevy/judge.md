# Technology: Bevy review

The work is defective when:
- A Bevy system declares conflicting mutable queries without disjoint filters or ParamSet.
- A system accesses a required resource through Res or ResMut before that resource exists.
- Code assumes a Commands mutation is immediately visible in the Bevy World.
- Dependent systems rely on Bevy registration order instead of declared schedule ordering.
