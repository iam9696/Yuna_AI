# Domain: Cybersecurity of Essential and Important Entities

This artifact serves an entity in Spain or the European Union that falls under the network and information security directive.

Vocabulary that applies:
- Essential entity and important entity: the two classes of entity the directive covers, set by sector and size.
- Risk-management measures: the technical and organisational measures the entity applies to its network and information systems.
- Incident and significant incident: an event that compromises the availability, authenticity, integrity or confidentiality of data or services; significant when it causes severe disruption or loss.
- Early warning, incident notification and final report: the three stages in which the entity reports a significant incident to its authority.
- Vulnerability disclosure: how a vulnerability reaches whoever can fix it.

What "correct" means here:
- These measures apply only to an entity the input declares essential or important. Neither its sector nor its size makes it one by assumption. The trap: every business with a website taken as falling under the directive.
- Administrative access to the artifact uses multi-factor authentication.
- Data the artifact exchanges over a network travels encrypted.
- The artifact records its security events (sign-ins, failed sign-ins, changes of permissions) with time, actor and outcome.
- The artifact offers a published way for anyone to report a vulnerability in it.

The typical wrong assumption:
- That compliance calls for an incident-reporting module, a monitoring console or extra security features. These rules apply to the functions the artifact has; nothing the input does not declare is added.
