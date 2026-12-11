# Capability: State Management review

The work is defective when:
- Consumers maintain competing authoritative copies of the same mutable fact.
- A derivable value is stored as an independently mutable duplicate.
- State-machine evidence covers only permitted transitions.
- A flag-based state model permits contradictory combinations.
