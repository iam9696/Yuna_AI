# Domain: Billing System Requirements in Spain review

A billing system subject to the requirements for billing software is defective when:
- an invoice is issued without its billing record generated at the moment of issue or immediately before, or an invoice is cancelled without a cancellation record;
- a record's fingerprint is not computed over its own content and the previous record's fingerprint, or the chain lets a change, gap or deletion pass undetected;
- a billing record can be edited or deleted once generated, or a change does not appear as a new record;
- an issued invoice lacks the QR code the tax administration specifies, or an invoice whose record is sent in verifiable mode lacks the legend «VERI*FACTU» or «Factura verificable en la sede electrónica de la AEAT»;
- the system neither sends every record to the tax administration as it is generated nor signs every record, keeps an event log and holds the records available to the administration;
- the producer's responsible declaration is missing or cannot be reached from within the system;
- it adds a billing system, submission to the tax administration or mode the input does not declare, or applies these requirements to a system the input does not declare subject to them; the billing system the input declares requires none of them.
