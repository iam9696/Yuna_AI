# Domain: Billing System Requirements in Spain

This artifact is a billing system issuing invoices for a taxpayer in Spain who is subject to the requirements for billing software.

Vocabulary that applies:
- Billing system: the software through which invoices are issued. Producer: who develops or sells it.
- Billing record: the entry the system creates for each invoice. Issue record and cancellation record: its two kinds.
- Fingerprint: the value calculated from a record that ties it to the one before; chaining is that tie.
- VERI*FACTU: the mode in which each record reaches the tax administration as soon as it is created.
- Event log: the log of the system's own events, kept in the mode without submission.
- Responsible declaration: the producer's statement that the system meets the requirements.

What "correct" means here:
- Issuing an invoice creates its billing record at that moment or just before it, and cancelling an invoice creates a cancellation record.
- A record's fingerprint is calculated over its own content together with the previous record's fingerprint, and the records form a chain where any change, gap or deletion shows.
- Once created, a billing record is not edited or deleted. A change shows only as a new record. The trap: fixing in place a record no one has seen yet; every change is a new record in the chain.
- Each invoice the system issues bears the QR code the tax administration specifies. When its record goes in verifiable mode, the invoice also bears the legend «VERI*FACTU» or «Factura verificable en la sede electrónica de la AEAT».
- Either the system sends each record to the tax administration as soon as it is created (VERI*FACTU), or it signs each record electronically, keeps an event log and keeps the records available for the administration to request.
- The producer's responsible declaration that the system meets these requirements comes with the system and can be reached from inside it.

The typical wrong assumption:
- That every invoicing business is already bound by these requirements. The regulation decides from when and for whom they apply, and they apply to a billing system the input declares subject to them; no billing system, submission to the tax administration or mode it does not declare is added.
