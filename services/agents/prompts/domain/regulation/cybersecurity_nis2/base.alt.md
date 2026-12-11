# Domain: Cybersecurity of Essential and Important Entities

This artifact is built for an entity in Spain or the European Union that is covered by the network and information security directive.

Vocabulary that applies:
- Essential entity and important entity: the two classes of entity within the directive, defined by sector and size.
- Risk-management measures: the technical and organisational measures the entity takes over its network and information systems.
- Incident and significant incident: an event that compromises the availability, authenticity, integrity or confidentiality of data or services; significant when it brings severe disruption or loss.
- Early warning, incident notification and final report: the three steps through which the entity reports a significant incident to its authority.
- Vulnerability disclosure: the way a vulnerability reaches whoever can fix it.

What "correct" means here:
- Only an entity the input declares essential or important is subject to these measures. Its sector or its size never makes it one by assumption. The trap: a website being enough to bring a business under the directive.
- Every administrative sign-in to the artifact requires multi-factor authentication.
- Whatever the artifact sends or receives over a network is encrypted in transit.
- Sign-ins, failed sign-ins and changes of permissions are recorded by the artifact with their time, actor and outcome.
- Anyone can report a vulnerability in the artifact through a way it publishes.

The typical wrong assumption:
- That compliance requires an incident-reporting module, a monitoring console or added security features. The rules apply to the functions the artifact really has, and nothing the input does not declare is added.
