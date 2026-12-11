# Domain: Billing System Requirements in Spain

This artifact is a billing system that issues invoices for a taxpayer in Spain subject to the requirements for billing software.

Vocabulary that applies:
- Billing system: the software that issues the invoices. Producer: who develops or markets it.
- Billing record: the entry the system generates for each invoice. Issue record and cancellation record: the two kinds.
- Fingerprint: the value computed from a record that links it to the previous one; chaining is that link.
- VERI*FACTU: the mode in which every record goes to the tax administration as it is generated.
- Event log: the log of the system's own events, kept in the mode without submission.
- Responsible declaration: the producer's statement that the system meets the requirements.

What "correct" means here:
- Every invoice issued generates its billing record at the moment of issue or immediately before, and every cancellation of an invoice generates a cancellation record.
- Each record carries a fingerprint computed over its own content and the fingerprint of the previous record, forming a chain in which any change, gap or deletion is detectable.
- No billing record is edited or deleted once generated. Any change appears only as a new record. The trap: correcting a record in place while nobody has seen it; a change is always a new record in the chain.
- Every invoice the system issues carries the QR code the tax administration specifies. An invoice whose record is sent in verifiable mode also carries the legend «VERI*FACTU» or «Factura verificable en la sede electrónica de la AEAT».
- The system sends every record to the tax administration as it is generated (VERI*FACTU), or else signs every record electronically, keeps an event log and holds the records available to the administration on request.
- The system carries its producer's responsible declaration that it meets these requirements, reachable from within the system.

The typical wrong assumption:
- That these requirements already bind every business that invoices. The regulation sets from when and for whom they apply, and they apply to a billing system the input declares subject to them; no billing system, submission to the tax administration or mode the input does not declare is added.
