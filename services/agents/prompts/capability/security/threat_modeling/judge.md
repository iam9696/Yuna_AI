# Capability: Threat Modeling review

A threat model is defective when:
- it leaves unanswered what is being built, what can go wrong, what is done about it, or whether that was good enough;
- an element that crosses a trust boundary is not examined for one of spoofing, tampering, repudiation, information disclosure, denial of service or elevation of privilege;
- a threat has no recorded response among mitigate, eliminate, transfer or accept, or has no owner;
- the system is not drawn as data flows between processes, data stores and external entities, or a trust boundary is not marked;
- a mitigation names no control in the system that implements it, or no test that shows it works;
- a threat comes from an imagined attacker profile instead of an element or a flow of the system.
